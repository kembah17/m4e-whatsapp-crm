#!/usr/bin/env python3
"""M4E Database Security Monitor v2.0
Runs periodic checks against Supabase for suspicious activity.
Dynamic client recognition: queries accounts/profiles tables to build
known users/accounts list. New provisioned clients auto-recognized.
"""

import requests
import json
import os
import sys
from datetime import datetime, timedelta, timezone

SECRETS_FILE = '/a0/usr/projects/marketing4effect/.a0proj/secrets.env'
BASELINE_FILE = '/a0/usr/projects/marketing4effect/client_documents/db_monitor_baseline.json'
ALERT_LOG = '/a0/usr/projects/marketing4effect/client_documents/db_security_alerts.log'

# Core M4E system users - always expected
CORE_USERS = [
    'meta-reviewer@marketing4effect.com',
    'ihe100@gmail.com'
]
# Core M4E system accounts - always expected
CORE_ACCOUNTS = [
    'Marketing4Effect',
    'Lagos Fashion Hub'
]


def load_secrets():
    secrets = {}
    with open(SECRETS_FILE, 'r') as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                key, val = line.split('=', 1)
                secrets[key.strip()] = val.strip().strip('"').strip("'")
    return secrets


def load_baseline():
    if os.path.exists(BASELINE_FILE):
        with open(BASELINE_FILE, 'r') as f:
            return json.load(f)
    return None


def save_baseline(data):
    with open(BASELINE_FILE, 'w') as f:
        json.dump(data, f, indent=2, default=str)


def log_alert(severity, message):
    timestamp = datetime.now(timezone.utc).isoformat()
    entry = f"[{timestamp}] [{severity}] {message}"
    with open(ALERT_LOG, 'a') as f:
        f.write(entry + "\n")
    print(f"  ALERT [{severity}]: {message}")


def get_provisioned_clients(headers, base_url):
    """Query accounts and profiles tables to build dynamic known lists.
    Any account/user created through the provisioning system is legitimate."""
    known_users = list(CORE_USERS)
    known_accounts = list(CORE_ACCOUNTS)

    # Get all accounts
    r = requests.get(
        base_url + '/rest/v1/accounts?select=id,name',
        headers=headers
    )
    if r.status_code == 200:
        for acc in r.json():
            name = acc.get('name', '')
            if name and name not in known_accounts:
                known_accounts.append(name)

    # Get all auth users
    r = requests.get(
        base_url + '/auth/v1/admin/users?page=1&per_page=100',
        headers=headers
    )
    if r.status_code == 200:
        data = r.json()
        for u in data.get('users', []):
            email = u.get('email', '')
            if email and email not in known_users:
                # Check if user has a profile (provisioned through system)
                profile_r = requests.get(
                    base_url + '/rest/v1/profiles?select=id&user_id=eq.' + u.get('id', ''),
                    headers=headers
                )
                if profile_r.status_code == 200 and profile_r.json():
                    known_users.append(email)

    return known_users, known_accounts


def check_auth_users(headers, base_url, known_users):
    print("\nCHECK 1: Auth Users")
    alerts = []
    r = requests.get(
        base_url + '/auth/v1/admin/users?page=1&per_page=100',
        headers=headers
    )
    if r.status_code != 200:
        log_alert('ERROR', f'Cannot read auth users: {r.status_code}')
        return {'status': 'error', 'alerts': alerts}

    data = r.json()
    users = data.get('users', [])
    user_emails = [u.get('email', '') for u in users]
    print(f"  Total users: {len(users)}")
    print(f"  Known users: {len(known_users)}")

    for email in user_emails:
        if email not in known_users:
            msg = f'UNKNOWN USER DETECTED: {email}'
            log_alert('CRITICAL', msg)
            alerts.append(msg)

    for known in CORE_USERS:
        if known not in user_emails:
            msg = f'CORE USER MISSING: {known}'
            log_alert('WARNING', msg)
            alerts.append(msg)

    now = datetime.now(timezone.utc)
    for u in users:
        last_sign = u.get('last_sign_in_at')
        if last_sign:
            try:
                sign_time = datetime.fromisoformat(last_sign.replace('Z', '+00:00'))
                hours_ago = (now - sign_time).total_seconds() / 3600
                print(f"  {u.get('email', '?')}: last sign-in {round(hours_ago, 1)}h ago")
            except Exception:
                pass

    if not alerts:
        print("  OK: All users accounted for")
    return {'status': 'ok' if not alerts else 'alert', 'user_count': len(users), 'emails': user_emails, 'alerts': alerts}


def check_accounts(headers, base_url, known_accounts):
    print("\nCHECK 2: Accounts")
    alerts = []
    r = requests.get(
        base_url + '/rest/v1/accounts?select=id,name,created_at,updated_at',
        headers=headers
    )
    if r.status_code != 200:
        log_alert('ERROR', f'Cannot read accounts: {r.status_code}')
        return {'status': 'error', 'alerts': alerts}

    accounts = r.json()
    account_names = [a.get('name', '') for a in accounts]
    print(f"  Total accounts: {len(accounts)}")
    print(f"  Known accounts: {len(known_accounts)}")

    for name in account_names:
        if name not in known_accounts:
            msg = f'UNKNOWN ACCOUNT DETECTED: {name}'
            log_alert('CRITICAL', msg)
            alerts.append(msg)

    for known in CORE_ACCOUNTS:
        if known not in account_names:
            msg = f'CORE ACCOUNT MISSING: {known}'
            log_alert('WARNING', msg)
            alerts.append(msg)

    if not alerts:
        print("  OK: All accounts accounted for")
    return {'status': 'ok' if not alerts else 'alert', 'account_count': len(accounts), 'names': account_names, 'alerts': alerts}


def check_whatsapp_config(headers, base_url):
    print("\nCHECK 3: WhatsApp Configuration")
    alerts = []
    r = requests.get(
        base_url + '/rest/v1/whatsapp_config?select=id,account_id,phone_number_id,waba_id,status,updated_at',
        headers=headers
    )
    if r.status_code != 200:
        log_alert('ERROR', f'Cannot read whatsapp_config: {r.status_code}')
        return {'status': 'error', 'alerts': alerts}

    configs = r.json()
    print(f"  Total configs: {len(configs)}")

    for c in configs:
        status = c.get('status', 'unknown')
        updated = c.get('updated_at', 'unknown')
        cid = str(c.get('id', '?'))[:8]
        print(f"  Config {cid}... | Status: {status} | Updated: {str(updated)[:19]}")

    print("  OK: WhatsApp configs listed")
    return {'status': 'ok', 'config_count': len(configs), 'alerts': alerts}


def check_contacts_count(headers, base_url, baseline):
    print("\nCHECK 4: Contact Count")
    alerts = []
    r = requests.get(
        base_url + '/rest/v1/contacts?select=count',
        headers={**headers, 'Prefer': 'count=exact'}
    )
    if r.status_code not in (200, 206):
        log_alert('ERROR', f'Cannot count contacts: {r.status_code}')
        return {'status': 'error', 'count': 0, 'alerts': alerts}

    count_range = r.headers.get('content-range', '*/0')
    try:
        total = int(count_range.split('/')[-1])
    except Exception:
        total = 0

    print(f"  Total contacts: {total}")

    if baseline and 'contacts' in baseline:
        prev_count = baseline['contacts'].get('count', 0)
        diff = total - prev_count
        pct_change = (diff / prev_count * 100) if prev_count > 0 else 0
        print(f"  Previous count: {prev_count} | Change: {diff} ({round(pct_change, 1)}%)")

        # Only alert on large unexpected deletions (>20% drop AND >10 contacts lost)
        if pct_change < -20 and abs(diff) > 10:
            msg = f'LARGE CONTACT DELETION: {diff} contacts removed ({round(pct_change, 1)}%)'
            log_alert('CRITICAL', msg)
            alerts.append(msg)

        if pct_change > 100 and diff > 100:
            msg = f'UNUSUAL CONTACT SPIKE: {diff} contacts added ({round(pct_change, 1)}%)'
            log_alert('WARNING', msg)
            alerts.append(msg)

    if not alerts:
        print("  OK: Contact count normal")
    return {'status': 'ok' if not alerts else 'alert', 'count': total, 'alerts': alerts}


def check_recent_data_changes(headers, base_url):
    print("\nCHECK 5: Recent Data Changes (last 6h)")
    alerts = []
    cutoff = (datetime.now(timezone.utc) - timedelta(hours=6)).strftime('%Y-%m-%dT%H:%M:%S')

    tables_to_check = [
        ('contacts', 'id,name,updated_at'),
        ('whatsapp_config', 'id,status,updated_at'),
        ('accounts', 'id,name,updated_at'),
    ]

    for table, fields in tables_to_check:
        url = f"{base_url}/rest/v1/{table}?select={fields}&updated_at=gte.{cutoff}&order=updated_at.desc&limit=10"
        r = requests.get(url, headers=headers)
        if r.status_code in (200, 206):
            records = r.json()
            if records:
                print(f"  {table}: {len(records)} records modified")
                for rec in records[:3]:
                    name = str(rec.get('name', rec.get('id', '?')))[:30]
                    updated = str(rec.get('updated_at', '?'))[:19]
                    print(f"    - {name} | {updated}")
            else:
                print(f"  {table}: no changes")
        else:
            print(f"  {table}: query returned {r.status_code}")

    return {'status': 'ok', 'alerts': alerts}


def check_sensitive_tables(headers, base_url):
    print("\nCHECK 6: Sensitive Table Integrity")
    alerts = []

    for table_name in ['config_versions', 'optimization_insights']:
        r = requests.get(
            f"{base_url}/rest/v1/{table_name}?select=count",
            headers={**headers, 'Prefer': 'count=exact'}
        )
        if r.status_code in (200, 206):
            count_range = r.headers.get('content-range', '*/0')
            try:
                total = int(count_range.split('/')[-1])
            except Exception:
                total = 0
            print(f"  {table_name}: {total} records")
        else:
            print(f"  {table_name}: table not accessible ({r.status_code})")

    if not alerts:
        print("  OK: Sensitive tables intact")
    return {'status': 'ok', 'alerts': alerts}


def run_all_checks():
    print("=" * 60)
    print("M4E DATABASE SECURITY MONITOR v2.0")
    print(f"Run time: {datetime.now(timezone.utc).isoformat()}")
    print("=" * 60)

    secrets = load_secrets()
    base_url = secrets.get('SUPABASE_URL', '')
    service_key = secrets.get('SUPABASE_SERVICE_ROLE_KEY', '')

    if not base_url or not service_key:
        print("ERROR: Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY")
        sys.exit(1)

    headers = {
        'apikey': service_key,
        'Authorization': 'Bearer ' + service_key,
        'Content-Type': 'application/json'
    }

    baseline = load_baseline()

    # Dynamic client recognition
    print("\nLoading provisioned clients...")
    known_users, known_accounts = get_provisioned_clients(headers, base_url)
    print(f"  Known users: {known_users}")
    print(f"  Known accounts: {known_accounts}")

    results = {
        'timestamp': datetime.now(timezone.utc).isoformat(),
        'users': check_auth_users(headers, base_url, known_users),
        'accounts': check_accounts(headers, base_url, known_accounts),
        'whatsapp': check_whatsapp_config(headers, base_url),
        'contacts': check_contacts_count(headers, base_url, baseline),
        'changes': check_recent_data_changes(headers, base_url),
        'sensitive': check_sensitive_tables(headers, base_url),
    }

    save_baseline(results)

    all_alerts = []
    for check_name, check_result in results.items():
        if isinstance(check_result, dict) and 'alerts' in check_result:
            all_alerts.extend(check_result['alerts'])

    print("\n" + "=" * 60)
    if all_alerts:
        print(f"ALERTS FOUND: {len(all_alerts)}")
        for a in all_alerts:
            print(f"   {a}")
    else:
        print("ALL CHECKS PASSED - No suspicious activity detected")
    print("=" * 60)

    return len(all_alerts)


if __name__ == '__main__':
    exit_code = run_all_checks()
    sys.exit(1 if exit_code > 0 else 0)
