# Google Sheets Lead Database — Setup Guide

## Overview

This guide sets up a **completely free, unlimited** lead capture system using Google Sheets as your database. Every scorecard submission automatically appears in your spreadsheet with full details.

**Cost: $0** | **Setup time: 5 minutes** | **Submissions: Unlimited**

---

## Step 1: Create the Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Name it: **"Marketing4Effect — Scorecard Leads"**
4. In Row 1, add these column headers (exactly as written):

| A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|
| Timestamp | Full Name | Email | Company Name | Phone | Score | Score Label | Category Scores |

5. **Bold Row 1** and freeze it (View > Freeze > 1 row)

---

## Step 2: Add the Google Apps Script

1. In your spreadsheet, click **Extensions > Apps Script**
2. Delete any existing code in the editor
3. Paste this entire script:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.fullName || '',
      data.email || '',
      data.companyName || '',
      data.phone || '',
      data.totalScore || '',
      data.scoreLabel || '',
      data.categoryScores || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({status: 'success'}))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({status: 'error', message: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput('Lead capture endpoint is active.')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

4. Click the **Save** icon (or Ctrl+S)
5. Name the project: **"Lead Capture"**

---

## Step 3: Deploy as Web App

1. Click **Deploy > New deployment**
2. Click the gear icon next to "Select type" and choose **Web app**
3. Set these options:
   - **Description:** "Scorecard Lead Capture"
   - **Execute as:** "Me" (your email)
   - **Who has access:** "Anyone"
4. Click **Deploy**
5. Click **Authorize access** when prompted
   - Choose your Google account
   - If you see "Google hasn't verified this app", click **Advanced > Go to Lead Capture (unsafe)**
   - Click **Allow**
6. **Copy the Web app URL** — it looks like:
   ```
   https://script.google.com/macros/s/AKfycb.../exec
   ```

---

## Step 4: Connect to Your Website

### Option A: Vercel Dashboard (Recommended)

1. Go to [vercel.com](https://vercel.com) > Your project > **Settings > Environment Variables**
2. Add a new variable:
   - **Name:** `NEXT_PUBLIC_SHEET_URL`
   - **Value:** Paste your Web app URL from Step 3
3. Click **Save**
4. Go to **Deployments** and click **Redeploy** (with "Use existing Build Cache" unchecked)

### Option B: .env.local File

Edit the `.env.local` file in your website folder:
```
NEXT_PUBLIC_SHEET_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

Then rebuild and redeploy.

---

## Step 5: Test It

1. Visit your scorecard page
2. Complete the 12 questions
3. Fill in the lead capture form
4. Click "Send Me My Report"
5. Check your Google Sheet — the lead should appear within seconds

---

## Managing Your Leads

Your Google Sheet is now a live lead database. Here is what you can do:

### Sort & Filter
- Click **Data > Create a filter** to add dropdown filters to each column
- Sort by Score to prioritise high-potential leads
- Filter by Score Label to focus on "Invisible" or "Mostly Invisible" businesses

### Colour-Code by Priority
- **Red (Score 0-9, Invisible):** Highest need, most likely to buy
- **Orange (Score 10-18, Mostly Invisible):** Strong prospects
- **Yellow (Score 19-27, Partially Visible):** Moderate prospects
- **Green (Score 28-36, Strong Foundation):** Lower urgency, upsell opportunities

### Export
- **File > Download > CSV** for import into any CRM
- **File > Download > Excel** for offline analysis

### Notifications
To get email alerts for new leads:
1. In Apps Script, add this function:

```javascript
function sendNotification(data) {
  var subject = 'New Scorecard Lead: ' + data.companyName;
  var body = 'Name: ' + data.fullName + '\n'
    + 'Email: ' + data.email + '\n'
    + 'Company: ' + data.companyName + '\n'
    + 'Phone: ' + data.phone + '\n'
    + 'Score: ' + data.totalScore + '/36 (' + data.scoreLabel + ')';
  MailApp.sendEmail('YOUR_EMAIL@gmail.com', subject, body);
}
```

2. Add `sendNotification(data);` before the `return` statement in `doPost`
3. Replace `YOUR_EMAIL@gmail.com` with your actual email
4. Save and redeploy (Deploy > Manage deployments > Edit > New version > Deploy)

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Leads not appearing | Check the NEXT_PUBLIC_SHEET_URL is set correctly in Vercel |
| "Authorization required" | Re-authorize: Extensions > Apps Script > Run doPost manually once |
| Script errors | Check Apps Script execution log: Executions tab in Apps Script editor |
| Results still show even if sheet fails | This is by design — users always see their results |

---

## Cost Summary

| Item | Cost |
|------|------|
| Google Sheets | Free |
| Google Apps Script | Free |
| Storage | Free (up to 10M cells per spreadsheet) |
| Email notifications | Free (up to 100/day with MailApp) |
| **Total** | **$0/month** |
