---
title: Send a One-Off Message to All Upcoming Guests with a Scheduled Message
description: Use a check-in scheduled message to reach every guest with an upcoming booking, choose who gets it, turn it off when you're done, and share photos as a PDF link.
category: platform-guides
section: Messaging & guest communication
sectionOrder: 10
tags:
  - Scheduled Messages
  - Automated Messages
  - Messaging
date: '2026-12-07'
draft: false
---

Sometimes you need to tell every upcoming guest the same thing, like renovation work next door, a new pool rule, or a welcome flyer with photos. There's no one-click button to message all upcoming guests, and AI Co-Host can't send one message to many guests. You can do it with a **scheduled message** instead.

---

> **TL;DR:** Create a scheduled message timed to **Check-in**, choose the properties, and click **Turn on**. SympleHost queues a copy for every upcoming booking whose send time hasn't passed. Check the list in **Outgoing messages → Upcoming**, cancel any guest who shouldn't get it, and switch the automation off once the last message has gone out. For photos, share a PDF link from Google Drive.

---

## How It Reaches Existing Bookings

When you switch on a scheduled message timed to **Check-in** or **Checkout**, SympleHost creates a copy for each confirmed booking that's already on your calendar, not just new ones. Each copy goes out at the time you chose, counted from that guest's own check-in or checkout.

A few things to know before you start:

- **Guests whose send time has passed don't get it.** If you choose "2 days before check-in", a guest arriving tomorrow doesn't get one. One exception: if a guest's send time passed less than an hour ago, their copy is still created and goes out within minutes. To keep control over who gets it, choose a send time comfortably ahead of your soonest guest's check-in.
- **Guests who are already staying** don't get a check-in message. To reach them too, create a second message timed to **Checkout**, or message them from the Inbox.
- **New Reservation messages don't work for this.** They only go out when a new booking is confirmed, so guests who booked earlier never get them.
- **New bookings get it too** while the message is switched on.

---

## Step 1: Write the Message

1. Go to **Messages** in the sidebar and click the **Scheduled messages** tab.
2. In **Automation templates**, click **+ Create New**.
3. **When**: choose **Check-in**, then how long before. For example, "1 day before check-in" reaches every guest whose check-in is more than a day away. Leave a margin of a few hours before your soonest guest's send time, so you have time to check the list in Step 3 before anything goes out.
4. **Where**: choose **Email** or **OTA** (the booking site's own messages, such as Airbnb or Booking.com).
5. **What**: write the message. Use **Insert variables** for the guest's name or the property name.
6. **Which properties**: choose **All properties**, or **Only some** to limit it to the properties the news is about.

💡 **If you see a Review before sending switch:** some accounts have a **Review before sending** switch on check-in and checkout automations. If yours does, switch it on before you turn the message on. Every copy then waits in **Outgoing messages → Awaiting approval**, and nothing goes out until you click **Approve** on it. Cancel the ones you don't want.

There's no condition for "check-in between these dates". **Send only when** only offers conditions such as **Stay length (nights)** and **Booking lead time (days)**, which counts from when the guest booked. To limit the message to one date range, cancel the messages for guests outside it in Step 3.

---

## Step 2: Turn It On

Click **Turn on**. This saves the message and switches it on in one step. Nothing is sent before you do.

Shortly after, a copy is queued for every upcoming booking that matches. Go straight to Step 3 to check the list.

---

## Step 3: Check Who Gets It

1. In **Scheduled messages**, click **Outgoing messages**.
2. Open the **Upcoming** tab.
3. Under **Automation**, pick your new message.

You now see one row per guest, with the time each message will go out. For each one you can:

- **Cancel message**: for guests who shouldn't get it, for example those arriving after the dates the news is about.
- **Send now**: send it straight away instead of waiting for the scheduled time. Use this if the news can't wait.
- **Edit**: change the wording for that guest only.

---

## Step 4: Switch It Off When You're Done

Once the last guest you wanted to reach has been sent the message, switch the automation off in **Automation templates**.

⚠️ **Important:** Switching it off cancels every copy that hasn't gone out yet. Don't switch it off until the messages you want have been sent. Check the **Sent** tab in **Outgoing messages**, filtered by your automation.

While it's on, guests who book in the meantime also get the message. Cancel theirs in **Outgoing messages** if it doesn't apply to them.

---

## Share Photos as a PDF Link

A link is the easiest way to share photos with many guests, because you add it once to the message:

1. Put your photos and text into one PDF, for example a flyer.
2. Upload the PDF to Google Drive.
3. Share the file so that anyone with the link can view it, then copy the link.
4. In your scheduled message, paste the link into the message text.

Check the link in a private browser window before you switch the message on, to make sure guests can open it without signing in.

💡 **Good to know:** Email messages can also carry files. Open a queued message from **Outgoing messages** and upload files under **Email options** (up to 5 files). This works one guest at a time, so a link is quicker for many guests. Messages sent through the booking site (**OTA**) can't carry files, so use a link there.

---

## Related Articles

- [Scheduled Messages and Variables: Send the Right Message at the Right Time](/platform-guides/set-up-automated-messages/)
- [Set Up Guest Messaging: The Complete Guide](/platform-guides/get-started-with-messages-ai-and-automation/)
- [Unified Inbox for Guest Messages in SympleHost](/platform-guides/inbox-communicate-with-guests/)
