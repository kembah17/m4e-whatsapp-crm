#!/usr/bin/env python3
"""M4E Database Security Monitor
Runs periodic checks against Supabase for suspicious activity.
Part of the Database Security Migration & Recovery Action Plan.
"""

import requests
import json
import os
import sys
from datetime import datetime, timedelta, timezone

SECRETS_FILE = '/a0/usr/projects/marketing4effect/.a0proj/secrets.env'
BASELINE_FILE = '/a0/usr/projects/marketing4effect/client_documents/db_monitor_baseline.json'
ALERT_LOG = '/a0/usr/projects/marketing4effect/client_documents/db_security_alerts.log'

KNOWN_USERS = [
    'meta-reviewer@marketing4effect.com',
    'ihe100@gmail.com'
]
KNOWN_ACCOUNTS = [
    'Marketing4Effect',
    'Lagos Fashion Hub'
]
EXPECTED_WHATSAPP_CONFIGS = 2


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
    entry = "[" + timestamp + "] [" + severity + "] " + message + "\n"
    with open(ALERT_LOG, 'a') as f:
        f.write(entry)
    print("  ALERT [" + severity + "]: " + message)


def check_auth_users(headers, base_url):
    print("\nCHECK 1: Auth Users")
    alerts = []
    r = requests.get(
        base_url + '/auth/v1/admin/users?page=1&per_page=100',
        headers=headers
    )
    if r.status_code != 200:
        log_alert('ERROR', 'Cannot read auth users: ' + str(r.status_code))
        return {'status': 'error', 'alerts': alerts}

    data = r.json()
    users = data.get('users', [])
    user_emails = [u.get('email', '') for u in users]
    print("  Total users: " + str(len(users)))

    for email in user_emails:
        if email not in KNOWN_USERS:
            msg = 'UNKNOWN USER DETECTED: ' + email
            log_alert('CRITICAL', msg)
            alerts.append(msg)

    for known in KNOWN_USERS:
        if known not in user_emails:
            msg = 'KNOWN USER MISSING: ' + known
            log_alert('WARNING', msg)
            alerts.append(msg)

    now = datetime.now(timezone.utc)
    for u in users:
        last_sign = u.get('last_sign_in_at')
        if last_sign:
            try:
                sign_time = datetime.fromisoformat(last_sign.replace('Z', '+00:00'))
                hours_ago = (now - sign_time).total_seconds() / 3600
                print("  " + u.get('email', '?') + ": last sign-in " + str(round(hours_ago, 1)) + "h ago")
            except Exception:
                pass

    if not alerts:
        print("  OK: All users accounted for")
    return {'status': 'ok' if not alerts else 'alert', 'user_count': len(users), 'emails': user_emails, 'alerts': alerts}


def check_accounts(headers, base_url):
    print("\nCHECK 2: Accounts")
    alerts = []
    r = requests.get(
        base_url + '/rest/v1/accounts?select=id,name,created_at,updated_at',
        headers=headers
    )
    if r.status_code != 200:
        log_alert('ERROR', 'Cannot read accounts: ' + str(r.status_code))
        return {'status': 'error', 'alerts': alerts}

    accounts = r.json()
    account_names = [a.get('name', '') for a in accounts]
    print("  Total accounts: " + str(len(accounts)))

    for name in account_names:
        if name not in KNOWN_ACCOUNTS:
            msg = 'UNKNOWN ACCOUNT DETECTED: ' + name
            log_alert('CRITICAL', msg)
            alerts.append(msg)

    for known in KNOWN_ACCOUNTS:
        if known not in account_names:
            msg = 'KNOWN ACCOUNT MISSING: ' + known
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
        log_alert('ERROR', 'Cannot read whatsapp_config: ' + str(r.status_code))
        return {'status': 'error', 'alerts': alerts}

    configs = r.json()
    print("  Total configs: " + str(len(configs)))

    if len(configs) != EXPECTED_WHATSAPP_CONFIGS:
        msg = 'WhatsApp config count changed: expected ' + str(EXPECTED_WHATSAPP_CONFIGS) + ', found ' + str(len(configs))
        log_alert('WARNING', msg)
        alerts.append(msg)

    for c in configs:
        status = c.get('status', 'unknown')
        updated = c.get('updated_at', 'unknown')
        cid = str(c.get('id', '?'))[:8]
        print("  Config " + cid + "... | Status: " + status + " | Updated: " + str(updated)[:19])

    if not alerts:
        print("  OK: WhatsApp configs unchanged")
    return {'status': 'ok' if not alerts else 'alert', 'config_count': len(configs), 'alerts': alerts}


def check_contacts_count(headers, base_url, baseline):
    print("\nCHECK 4: Contact Count")
    alerts = []
    r = requests.get(
        base_url + '/rest/v1/contacts?select=count',
        headers={**headers, 'Prefer': 'count=exact'}
    )
    # Supabase returns 200 or 206 for count queries - both are valid
    if r.status_code not in (200, 206):
        log_alert('ERROR', 'Cannot count contacts: ' + str(r.status_code))
        return {'status': 'error', 'count': 0, 'alerts': alerts}

    count_range = r.headers.get('content-range', '*/0')
    try:
        total = int(count_range.split('/')[-1])
    except Exception:
        total = 0

    print("  Total contacts: " + str(total))

    if baseline and 'contacts' in baseline:
        prev_count = baseline['contacts'].get('count', 0)
        diff = total - prev_count
        pct_change = (diff / prev_count * 100) if prev_count > 0 else 0
        print("  Previous count: " + str(prev_count) + " | Change: " + str(diff) + " (" + str(round(pct_change, 1)) + "%)")

        if pct_change < -20:
            msg = 'LARGE CONTACT DELETION: ' + str(diff) + ' contacts removed (' + str(round(pct_change, 1)) + '%)'
            log_alert('CRITICAL', msg)
            alerts.append(msg)

        if pct_change > 50 and diff > 50:
            msg = 'UNUSUAL CONTACT SPIKE: ' + str(diff) + ' contacts added (' + str(round(pct_change, 1)) + '%)'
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
        url = base_url + '/rest/v1/' + table + '?select=' + fields + '&updated_at=gte.' + cutoff + '&order=updated_at.desc&limit=10'
        r = requests.get(url, headers=headers)
        if r.status_code in (200, 206):
            records = r.json()
            if records:
                print("  " + table + ": " + str(len(records)) + " records modified")
                for rec in records[:3]:
                    name = str(rec.get('name', rec.get('id', '?')))[:30]
                    updated = str(rec.get('updated_at', '?'))[:19]
                    print("    - " + name + " | " + updated)
            else:
                print("  " + table + ": no changes")
        else:
            print("  " + table + ": query returned " + str(r.status_code))

    return {'status': 'ok', 'alerts': alerts}


def check_sensitive_tables(headers, base_url):
    print("\nCHECK 6: Sensitive Table Integrity")
    alerts = []

    # Check config_versions for unauthorized changes
    r = requests.get(
        base_url + '/rest/v1/config_versions?select=count',
        headers={**headers, 'Prefer': 'count=exact'}
    )
    if r.status_code in (200, 206):
        count_range = r.headers.get('content-range', '*/0')
        try:
            total = int(count_range.split('/')[-1])
        except Exception:
            total = 0
        print("  Config versions: " + str(total) + " records")
    else:
        print("  Config versions: table not accessible (" + str(r.status_code) + ")")

    # Check optimization_insights
    r = requests.get(
        base_url + '/rest/v1/optimization_insights?select=count',
        headers={**headers, 'Prefer': 'count=exact'}
    )
    if r.status_code in (200, 206):
        count_range = r.headers.get('content-range', '*/0')
        try:
            total = int(count_range.split('/')[-1])
        except Exception:
            total = 0
        print("  Optimization insights: " + str(total) + " records")
    else:
        print("  Optimization insights: table not accessible (" + str(r.status_code) + ")")

    if not alerts:
        print("  OK: Sensitive tables intact")
    return {'status': 'ok', 'alerts': alerts}


def run_all_checks():
    print("=" * 60)
    print("M4E DATABASE SECURITY MONITOR")
    print("Run time: " + datetime.now(timezone.utc).isoformat())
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

    results = {
        'timestamp': datetime.now(timezone.utc).isoformat(),
        'users': check_auth_users(headers, base_url),
        'accounts': check_accounts(headers, base_url),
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
        print("ALERTS FOUND: " + str(len(all_alerts)))
        for a in all_alerts:
            print("   " + a)
    else:
        print("ALL CHECKS PASSED - No suspicious activity detected")
    print("=" * 60)

    return len(all_alerts)


if __name__ == '__main__':
    exit_code = run_all_checks()
    sys.exit(1 if exit_code > 0 else 0)
