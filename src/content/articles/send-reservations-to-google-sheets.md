---
title: "Send New Reservations to a Google Sheet Automatically"
description: "Copy one script into Google Sheets, connect it to SympleHost, and every new booking, change and cancellation shows up in your spreadsheet. Free, no coding needed."
category: platform-guides
section: Integrations
sectionOrder: 4
tags:
  - Google Sheets
  - Webhooks
  - Reservations
  - Integrations
  - Automation
date: '2026-12-31'
draft: false
---

Get every new booking in your own Google Sheet, without typing it in. When a booking changes or is cancelled, its row updates too.

You copy and paste one script. You don't need to write any code, and it's free.

| Step | Where | What you do |
| --- | --- | --- |
| [1. Add the script](#step-1-add-the-script-to-your-sheet) | Google Sheets | Paste and save |
| [2. Get your link](#step-2-get-your-link) | Google Sheets | Turn the script into a web link |
| [3. Connect](#step-3-connect-it-to-symplehost) | SympleHost | Paste the link |
| [4. Test](#step-4-test-it) | Both | Check that a booking arrives |

## Before You Start

- You need to be an **Account Owner** or **Account Admin** in SympleHost.
- Use a Google account you'll keep. The sheet stops updating if that account is closed.
- Only new activity is sent. Bookings you already have are not copied over, but one is added the next time it changes.

## Step 1: Add the Script to Your Sheet

1. Create a new Google Sheet, or open the one you want to use.
2. Click **Extensions → Apps Script**. A code page opens in a new tab.
3. Delete everything on that page.
4. Copy the whole script below and paste it in.
5. Click the **Save** icon.

```javascript
// SympleHost to Google Sheets: one row per reservation, kept up to date.
const SHEET_NAME = 'Reservations';
const HEADERS = [
  'Reservation ID', 'Reservation #', 'Status', 'Property', 'Check-in', 'Check-out',
  'Nights', 'Guests', 'Guest name', 'Guest email', 'Guest phone', 'Total',
  'Amount paid', 'Amount due', 'Currency', 'Payment status', 'Source', 'Booked at',
  'Last updated', 'Update order'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000); // one booking at a time
  try {
    const event = JSON.parse(e.postData.contents);
    if (!/^reservation\./.test(event.type)) return ok();

    const sheet = getSheet();
    const record = event.data.data;
    const a = record.attributes;
    const guest = a.guest || {};
    const row = [
      text(record.id), text(a.reservation_number), text(a.status), text(propertyNames(a)),
      date(a.start_date), date(a.end_date), number(a.nights_count), number(a.guest_count),
      text(guest.name), text(guest.email), text(guest.phone), number(a.total_amount),
      number(a.amount_paid), number(a.amount_due), text(a.currency), text(a.payment_status),
      text(a.source_platform), text(a.created_at), new Date(), number(event.sequence)
    ];

    const existing = findRow(sheet, record.id);
    if (existing) {
      // An older update that arrives late must not replace a newer one.
      const saved = Number(sheet.getRange(existing, HEADERS.length).getValue()) || 0;
      if (event.sequence < saved) return ok();
      sheet.getRange(existing, 1, 1, row.length).setValues([row]);
    } else {
      const next = nextRow(sheet);
      if (next > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 100);
      sheet.getRange(next, 1, 1, row.length).setValues([row]);
    }
    SpreadsheetApp.flush();
    return ok();
  } finally {
    lock.releaseLock();
  }
}

// Keeps the + in phone numbers, and stops typed text from running as a formula.
function text(value) {
  return value ? "'" + value : '';
}

function number(value) {
  return value === null || value === undefined || isNaN(value) ? '' : Number(value);
}

function date(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : text(value);
}

// A booking can cover more than one property.
function propertyNames(a) {
  const names = (a.bookings || []).map(function (b) { return b.listing_name; }).filter(Boolean);
  return names.length ? Array.from(new Set(names)).join(', ') : a.listing_name;
}

// The first free row, going by Reservation ID, so your own columns don't matter.
function nextRow(sheet) {
  const ids = sheet.getRange(1, 1, sheet.getLastRow(), 1).getValues();
  let row = ids.length;
  while (row > 1 && ids[row - 1][0] === '') row--;
  return row + 1;
}

function getSheet() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = book.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function findRow(sheet, reservationId) {
  const last = sheet.getLastRow();
  if (last < 2) return null;
  const ids = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (ids[i][0] === reservationId) return i + 2;
  }
  return null;
}

function ok() {
  return ContentService.createTextOutput('ok');
}
```

⚠️ **Already have a tab called Reservations?** Rename it first. The script makes its own tab with that name.

## Step 2: Get Your Link

1. On the same page, click **Deploy → New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Set these two options exactly:

| Option | Choose |
| --- | --- |
| **Execute as** | **Me** |
| **Who has access** | **Anyone** |

4. Click **Deploy**, then **Authorize access**, and choose your Google account.
5. Google may say **Google hasn't verified this app**. You see this because the script is your own and isn't a published app. Click **Advanced**, then **Go to (your project name)**, then **Allow**.
6. Copy the **Web app URL**. It ends in `/exec`.

⚠️ **Keep this link private, like a password.** Anyone who has it can add or change rows in your sheet.

## Step 3: Connect It to SympleHost

1. In SympleHost, go to **Settings → Integrations**.
2. Find **API & webhooks** and click **Manage**.
3. Open the **Webhooks** tab. If you added a test endpoint for this sheet earlier, open it and delete it.
4. Click **Add endpoint**.
5. Paste your link into **Endpoint URL**.
6. Under **Events to subscribe**, the three reservation events are already ticked: **reservation.created**, **reservation.updated** and **reservation.cancelled**. Leave them ticked, and leave the rest empty.
7. Click **Create endpoint**.

![The Add webhook endpoint page with a Google script link in Endpoint URL and the events to choose from](/uploads/send-reservations-to-google-sheets/add-endpoint.png)

SympleHost shows a **signing secret**. You don't need it for this set-up, so click **I've saved it**.

## Step 4: Test It

1. Create a reservation in SympleHost on dates you can spare. See [Creating a Reservation Manually](/platform-guides/creating-a-reservation-manually/).
2. Open your Google Sheet. A new **Reservations** tab should appear within a few seconds, with your booking in it.
3. Cancel the test reservation. The **Status** in the same row changes to **cancelled**.

That's it. New bookings now arrive on their own.

## Using Your Sheet

- **Add your own columns to the right** of **Update order**. The script never touches them.
- **Don't move, rename or delete the script's columns.** You can hide the ones you don't need.
- **Don't type over the script's columns.** The next update replaces what you typed.
- **You can sort and filter** as you like. The script finds each booking by its **Reservation ID**.
- **The sheet doesn't change SympleHost.** Editing a row does not change the booking.

Your sheet holds guest names, emails and phone numbers. Share it only with people who need it.

## Common Problems

First, open your endpoint in the **Webhooks** tab and look at **Recent deliveries**. The **Code** column tells you what went wrong.

| What you see | How to fix it |
| --- | --- |
| Code **302**, **401** or **403**, marked failed | **Who has access** is not set to **Anyone**. In Apps Script, click **Deploy → Manage deployments**, click the pencil, change it and click **Deploy** |
| Code **404** | The link is wrong or was deleted. Copy the **Web app URL** again and check that it ends in `/exec`, not `/dev` |
| Marked delivered, but no row in the sheet | In Apps Script, click **Executions** on the left to see the error. Check that you pasted the whole script |
| The endpoint says **Disabled** | It failed eight times in a row. Fix the cause first, then click **Reactivate** |
| No deliveries at all | Check that the endpoint is **Active** and the three reservation events are ticked |

After you fix it, click **Replay** next to a failed delivery to send that booking again.

**I changed the script and nothing happened.** Saving isn't enough. Click **Deploy → Manage deployments**, click the pencil, choose **New version** under **Version**, then click **Deploy**. Your link stays the same.

**Bookings are missing from a time when the endpoint was turned off.** If you clicked **Disable** yourself, bookings from that time are not sent later. Add them by hand.

Stuck? Email [support@symplehost.ai](mailto:support@symplehost.ai) and tell us which step you're on.

## Prefer Zapier or Make?

You can use a paid automation tool in place of the script. Create a **Catch Hook** in Zapier, or a **Custom webhook** in Make. Paste the link it gives you in [Step 3](#step-3-connect-it-to-symplehost), then add a Google Sheets step there.

## Related Articles

- [Set Up Webhooks for Real-Time SympleHost Events](/platform-guides/set-up-webhooks/)
- [Creating a Reservation Manually](/platform-guides/creating-a-reservation-manually/)
- [How to Manage Bookings & Your Calendar](/platform-guides/manage-bookings-and-calendar/)
