---
title: How to Create and Manage Quotes
description: Build a quote with stays, services and extras, set how the guest pays, hold the dates while they decide, and see what happens when it's paid.
category: platform-guides
section: Quotes & payments
sectionOrder: 1
tags:
  - Quotes
  - Pricing
  - Payments
  - Guests
date: '2026-12-27'
draft: false
---

## What a Quote Is

A quote is one page you send to a guest. It shows what they get, what it costs, and how to pay. The guest opens it on their phone, with no app and no sign in.

Use a quote when a guest asks "how much?" and wants more than a simple booking, such as a stay with an airport pickup, or two houses for one group.

---

## Create a Quote

1. Open **Quotes** in the left menu, under **Direct**.
2. Click **New quote**.
3. Search for your guest, or create a new customer.
4. Click **Start quote**.

Then add what the guest asked for:

| Add | Use it for |
| --- | --- |
| **Property** | A stay. Set the dates and guests, then pick a place that is available. The price comes from your own rates. |
| **Service** | Something you sell in SympleHost, such as an airport transfer. Set the date and time, and link it to the stay. |
| **Custom line** | Anything else, such as a birthday hamper. Type what it is and the amount. Add a stay or service first, because a custom line is attached to one. |

For a group, click **Property** again to add another place to the same quote.

![A quote with a stay, a service, a custom line and the total](/uploads/quotes/builder.png)

### Give a Discount

Click **Add quote discount** and choose a percentage or an amount. The reason is only for you. The guest does not see it. The discount does not apply to custom lines.

---

## Set How the Guest Pays

You need at least one way to get paid before you can send a quote.

| Way to pay | How it works | Where to set it up |
| --- | --- | --- |
| **Online** | The guest pays on the quote. The booking confirms by itself. | **Settings → Payment Methods** |
| **Offline** | The guest pays you by bank transfer or your own payment link. You record the payment. | **Set up offline payment**, on the quote |

For offline payments, add your bank details or payment link. Then choose how long to keep the dates while you wait for the money.

![The offline payment settings, with bank details and how long to hold the dates](/uploads/quotes/offline-payments.png)

Next, click **Review & send** and choose the payment terms:

- **Pay in full**: the whole amount now.
- **Deposit + balance**: part now, the rest later. The guest can still choose to pay in full.

---

## Choose How Long the Quote Lasts

A quote has two separate times:

- **Quote expires** is how long the guest has to say yes.
- **Hold dates** is how long you keep the dates for them.

**Sending a quote does not block your calendar.** Without a hold, someone else can book those nights while your guest is thinking.

### Hold the Dates

1. On **Review & send**, tick **Hold dates**.
2. Choose **24 hours**, **48 hours**, **3 days** or **7 days**.
3. Send the quote.

![Hold dates ticked, with the choice of 24 hours, 48 hours, 3 days or 7 days](/uploads/quotes/hold-dates.png)

The nights close on all your connected channels. On your calendar, the hold is a striped bar that counts down.

![The calendar with a striped bar showing the held nights](/uploads/quotes/calendar-hold.png)

A hold ends in one of three ways:

- **The guest pays.** It becomes their booking.
- **The time runs out.** The nights open again by themselves.
- **You click Release dates** on the quote, to open them early.

Good to know:

- A hold keeps the stay, not the services.
- A hold can't last longer than the quote.
- Blocks you add by hand on the calendar do not end by themselves. To keep dates for a set time, use a quote.

---

## Send It to the Guest

On **Review & send**, tick **Email** or **WhatsApp**, add a short message, and click **Send quote**. WhatsApp needs a phone number saved for the guest.

To share it in another chat, click **Copy link only** and paste the link.

### Change a Quote You Have Sent

Open the quote, click **Edit**, make your changes, and send it again. The guest can use the same link.

Editing lets go of the hold. Check that **Hold dates** is still ticked before you send it again.

---

## What Happens When It's Paid

**If the guest pays online**, the quote changes to **Paid**, the booking is created, and you get an email.

**If the guest pays offline**, there is one step for you:

1. The guest confirms the booking on the quote. It changes to **Accepted**, and the dates are held.
2. When the money arrives, open the quote and click **Record payment**.
3. Choose the deposit, the full amount or another amount, and save. The quote changes to **Paid**.

Click **View order** to see the stay and services together, what has been paid, and what is still due. You can collect the balance there too.

![An order showing the total, the amount paid, the amount due, and each item](/uploads/quotes/order.png)

---

## Quote Statuses

| Status | What it means |
| --- | --- |
| **Draft** | Not sent yet. |
| **Sent** | Sent to the guest. |
| **Viewed** | The guest has opened it. |
| **Accepted** | The guest confirmed and will pay offline. |
| **Paid** | You have been paid, in full or in part. |
| **Expired** | The time to say yes has ended. |
| **Cancelled** | You cancelled the quote. |

---

## Troubleshooting

### I Can't Send the Quote

Check that you have set up online or offline payment, and that every stay is still available for its dates.

### I Can't Add a Custom Line

Add a stay or service first.

### I Can't Tick WhatsApp

Add a phone number to the customer.

### Someone Else Booked the Dates

The quote had no hold, or the hold had ended. Edit the quote, choose other dates or another place, and tick **Hold dates**.

---

## Related Articles

- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [Managing Partial Payments and Deposits](/platform-guides/partial-payments-and-deposits/)
- [How to Add a Direct Booking](/platform-guides/adding-direct-bookings/)
- [Creating & Managing Services](/platform-guides/creating-and-managing-services/)
- [How to Set Up Payments](/getting-started/set-up-payments-stripe/)

## Watch How It Works

**Quotes, from price to paid.** About 5 minutes, with sound.

<video controls preload="metadata" poster="/uploads/quotes/poster.png" style="width:100%;border-radius:8px;">
  <source src="/videos/quotes-from-price-to-paid.mp4" type="video/mp4" />
</video>

**Just the hold.** About 1 minute, with sound.

<video controls preload="metadata" poster="/uploads/quotes/poster-hold.png" style="width:100%;border-radius:8px;">
  <source src="/videos/hold-dates-with-a-quote.mp4" type="video/mp4" />
</video>
