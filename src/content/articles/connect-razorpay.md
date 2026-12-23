---
title: How to Connect Razorpay
description: Connect your Razorpay account so guests in India can pay for direct bookings by UPI, card, netbanking or wallet.
category: getting-started
section: Set up payments
sectionOrder: 4
tags:
  - Payments
  - Payment Gateway
  - Razorpay
  - India
  - UPI
date: '2026-12-23'
draft: false
---

<div style="padding:12px;margin:16px 0;border:1px solid #e5e7eb;border-radius:12px;">
  <video controls preload="metadata" poster="/uploads/connect-razorpay/poster.png" style="width:100%;border-radius:8px;">
    <source src="/videos/connect-razorpay.mp4" type="video/mp4" />
  </video>
  <p style="margin:10px 0 0;"><strong>Prefer to watch? (about 80 seconds, no sound)</strong><br />The whole setup in test mode, on both the Razorpay and SympleHost side.</p>
</div>

## What You Get with Razorpay

Razorpay is a payment gateway for India. Once it is connected, guests who book directly with you pay on Razorpay's payment page by **UPI, card, netbanking or wallet**. The money settles directly to your own Razorpay account.

Razorpay works with listings priced in **INR (Indian Rupee)** only.

You pay Razorpay's own fees. SympleHost takes no commission.

---

## Before You Start

You need:

- A **Razorpay account**. Sign up at [dashboard.razorpay.com](https://dashboard.razorpay.com). You must be an **Owner** or **Admin** on it, because other roles can't see the API keys.
- **Payment Gateway** enabled on your SympleHost plan. If the Razorpay card says *Payment gateway not enabled*, contact SympleHost support.

**You can set up and test everything today in Razorpay's Test Mode.** To take real payments, Razorpay must first:

1. **Approve your KYC.** Razorpay asks for your business and identity documents. Live Mode opens once your account is activated.
2. **Verify your website.** Razorpay needs your website details before it gives you live keys, and says this takes up to 3 working days.

---

## Step 1: Create Your API Keys in Razorpay

Razorpay has a **Test Mode** and a **Live Mode**. Each has its own keys and its own webhooks.

1. Log in to the [Razorpay Dashboard](https://dashboard.razorpay.com). Use the drop-down at the top to choose the mode. Start with **Test Mode**.

![Razorpay Dashboard drop-down for switching between Test Mode and Live Mode](/uploads/connect-razorpay/01-test-live-mode.jpg)

*Image: Razorpay Docs*

2. Click **Account & Settings** in the left menu. Under **Website and app settings**, click **API keys** (some accounts show **Websites & API keys**).

![Illustration of Razorpay's Account & Settings page with API keys highlighted](/uploads/connect-razorpay/02-api-keys-menu.png)

*Illustration. Your Razorpay Dashboard may look slightly different.*

3. Click **Generate Key**.
4. Copy the **Key ID** and the **Key Secret** and keep them somewhere safe. Razorpay shows the Key Secret only once.

![Illustration of Razorpay's new key window with the Key ID and Key Secret highlighted](/uploads/connect-razorpay/03-new-key.png)

*Illustration. Your Razorpay Dashboard may look slightly different.*

Test keys start with `rzp_test_` and live keys with `rzp_live_`.

Razorpay has its own short videos for this step: [test keys](https://www.youtube.com/watch?v=VOn8JlGPG2I) and [live keys](https://www.youtube.com/watch?v=Cer8UfBGX_E).

---

## Step 2: Paste the Keys into SympleHost

1. In SympleHost, click your **profile photo or name** in the top right, then choose **Settings**.
2. Under **Direct Bookings**, click **Payment Methods**.
3. Choose **Razorpay**, then click **Connect Razorpay**.

![SympleHost payment provider list with Razorpay selected](/uploads/connect-razorpay/04-choose-razorpay.png)

4. In the panel that opens, paste your **Key ID** and **Key Secret**.
5. Set **Test mode keys (rzp_test_…)**:
   - **Ticked** for a test key.
   - **Unticked** for a live key.

![API keys section of the Connect Razorpay panel in SympleHost](/uploads/connect-razorpay/05-panel-keys.png)

**Keep this panel open.** You need the webhook URL in it for the next step.

---

## Step 3: Add the Webhook in Razorpay

The webhook is how Razorpay tells SympleHost that a guest has paid, so bookings confirm automatically.

1. In the SympleHost panel, scroll to **Webhook** and copy the URL under **In Webhook URL — paste this**.

![Webhook section of the Connect Razorpay panel, with the URL to copy and the Webhook Secret box](/uploads/connect-razorpay/06-panel-webhook.png)

2. In another browser tab, open the Razorpay Dashboard **in the same mode as your keys**.
3. Go to **Account & Settings**. Under **Website and app settings**, click **Webhooks**, then **Add New Webhook**.

![Illustration of Razorpay's Account & Settings page with Webhooks highlighted](/uploads/connect-razorpay/07-webhooks-menu.png)

*Illustration. Your Razorpay Dashboard may look slightly different.*

4. Fill in the form:
   - **Webhook URL**: paste the URL from SympleHost.
   - **Secret**: make one up, and keep a copy. Razorpay doesn't create it for you. Don't reuse your Key Secret.
   - **Alert Email**: your email, so Razorpay can tell you if the webhook stops working.
   - **Active Events**: tick `payment_link.paid` and `payment.failed`. You don't need the others.

![Illustration of Razorpay's Webhook Setup form with the URL, secret and two events filled in](/uploads/connect-razorpay/08-webhook-form.png)

*Illustration. Your Razorpay Dashboard may look slightly different.*

5. Click **Create Webhook**. If Razorpay asks for an OTP in Test Mode, enter `754081`, its standard test code.

---

## Step 4: Connect

1. Go back to the SympleHost panel and paste the same secret into **Webhook Secret**.
2. Click **Connect Razorpay**.

SympleHost checks your Key ID and Key Secret with Razorpay straight away. The Webhook Secret can only be checked when Razorpay sends its first webhook, so make sure it matches exactly.

The card now shows **Pending webhook**. That is expected.

3. Because you've already created the webhook, click **I've set the webhook URL — activate**.

![Razorpay card showing Pending webhook and the activate button](/uploads/connect-razorpay/09-pending-webhook.png)

The card changes to **Connected**.

---

## Step 5: Set Razorpay as Your Active Gateway

Click **Set as active**. The card shows **Active**, and new direct bookings, service orders and payment links now go through Razorpay.

![Razorpay card showing Connected, with the Set as active button](/uploads/connect-razorpay/10-set-active.png)

Only one online gateway can be connected at a time. If another one is already connected, disconnect it first.

---

## Step 6: Make a Test Payment

Before you share your booking site with guests:

1. In Test Mode, make a small booking on your own direct booking site.
2. Pay with one of [Razorpay's test cards](https://razorpay.com/docs/payments/payments/test-card-details/), using any CVV and any future expiry date. On the practice bank page, choose **Success**. No real money moves.
3. Check that the reservation shows as **paid** in SympleHost.
4. On the Razorpay card, **Last webhook** should now show a date. That means Razorpay is reaching SympleHost.
5. **Cancel the test reservation** in SympleHost, so its dates open up again for real guests.

---

## Step 7: Go Live

Once Razorpay has activated your account:

1. Switch the Razorpay Dashboard to **Live Mode**.
2. Generate **live** keys (Step 1).
3. In SympleHost, click **Disconnect** on the Razorpay card, then **Connect Razorpay**. Paste the live keys and leave **Test mode keys** unticked.
4. Add the webhook again in Live Mode (Step 3). The test webhook doesn't carry over.
5. Paste the live webhook secret and connect. Then click **I've set the webhook URL — activate** and **Set as active**.

The card should show **Mode: Production (live)**. While it shows **Test (sandbox)**, you can't collect real payments.

---

## What the Razorpay Card Statuses Mean

| Status | What it means | What to do |
| --- | --- | --- |
| **Not connected** | No Razorpay keys saved yet. | Follow Steps 1–4. |
| **Pending webhook** | Your keys work, but SympleHost is waiting for you to confirm the webhook. | Add the webhook in Razorpay (Step 3), then click **I've set the webhook URL — activate**. |
| **Connected** | Razorpay is ready but isn't taking payments yet. | Click **Set as active**. |
| **Active** | Guests are paying through Razorpay. | Nothing. Check **Last webhook** after your first real payment. |

---

## Troubleshooting

**"Razorpay rejected this Key ID / Key Secret pair."**
One of the values is wrong or incomplete, or the key has been regenerated. Copy both again. If you no longer have the Key Secret, create a new one in Razorpay.

**"This key doesn't match the mode you selected."**
Tick **Test mode keys** for a key that starts with `rzp_test_`. Untick it for `rzp_live_`.

**"We couldn't reach Razorpay to check these credentials."**
This is usually temporary. Try again in a few minutes.

**A guest paid, but the reservation still shows unpaid.**
In the Razorpay Dashboard, in the same mode that is connected in SympleHost, open **Webhooks** and check that:

- The webhook is **enabled**. Razorpay turns a webhook off if it keeps failing for 24 hours.
- The URL matches the one in SympleHost, and `payment_link.paid` is ticked.
- The secret is the same in both places. If you aren't sure, set a new secret on the webhook in Razorpay, then disconnect and connect again in SympleHost with that secret. Finish by clicking **I've set the webhook URL — activate** and **Set as active** again, or guests can't pay through Razorpay.

**I can't see live keys in Razorpay.**
Your account isn't activated yet, or your website isn't verified. Check **Account & Settings → Website and app settings**.

**Razorpay shows "Not available" in SympleHost.**
Razorpay is for accounts in India. If your business is in India and you still see this, contact SympleHost support.

**Payments fail for some listings.**
Razorpay only takes INR. Check the currency of the listing.

**I created new keys or changed the webhook secret.**
Disconnect and connect again with the new values. Then click **I've set the webhook URL — activate** and **Set as active** again.

---

## Related Guides

- [How to Set Up Payments](/getting-started/set-up-payments-stripe/)
- [Partial Payments and Deposits](/platform-guides/partial-payments-and-deposits/)
