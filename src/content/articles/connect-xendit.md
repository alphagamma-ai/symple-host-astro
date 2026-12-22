---
title: How to Connect Xendit
description: Connect your Xendit account so guests in Indonesia and Southeast Asia can pay for direct bookings by virtual account, e-wallet, QRIS or card.
category: getting-started
section: Set up payments
sectionOrder: 3
tags:
  - Payments
  - Payment Gateway
  - Xendit
  - Indonesia
  - Southeast Asia
date: '2026-12-22'
draft: false
---

## What You Get with Xendit

Xendit is a payment gateway for Southeast Asia. Once it is connected, guests who book directly with you pay on Xendit's checkout page using the methods you have switched on in Xendit, such as virtual accounts, e-wallets, QRIS and cards.

Xendit works with listings priced in:

- **IDR**: Indonesian Rupiah
- **PHP**: Philippine Peso
- **VND**: Vietnamese Dong
- **THB**: Thai Baht
- **SGD**: Singapore Dollar
- **MYR**: Malaysian Ringgit

You pay Xendit's own fees. SympleHost takes no commission.

---

## Before You Start

You need:

- A **Xendit account**. Sign up at [dashboard.xendit.co](https://dashboard.xendit.co).
- **Payment Gateway** enabled on your SympleHost plan. If the Xendit card says *Payment gateway not enabled*, contact SympleHost support.

**To take real payments, Xendit must have verified your business and turned on your payment channels.** In the Xendit dashboard:

1. Complete account verification. Xendit asks for business documents for your country.
2. Go to **Payment Channels** and activate the methods you want guests to use. Some activate right away; others take a few business days.

Until verification is done, you can only use Xendit's **Test mode**.

---

## Step 1: Create a Secret API Key

Xendit has a **Test mode** and a **Live mode**, each with its own keys and its own webhook settings. To switch between them, click your business name at the bottom left of the dashboard and choose **Switch to Test / Live Mode**.

1. In the Xendit dashboard, make sure you are in the mode you want (start with **Test**). In Test mode, a yellow **TEST MODE** bar runs across the top.
2. Click **Settings** in the left menu, then **Developers** (under **Setup & Integration**).

![Xendit Settings page with the Developers card under Setup & Integration](/uploads/connect-xendit/01.png)

3. Under **API Keys → Secret keys**, click **Generate secret key**.

![Xendit Developers page listing secret keys and their permissions](/uploads/connect-xendit/02.png)

4. Give the key a name (for example, *SympleHost*). In the permissions list, set **Money-in products** to **Write**, so the key can take payments. You can leave everything else as it is.

![Xendit API key permissions, with Money-in products set to Write](/uploads/connect-xendit/03.png)

5. Save, then copy the key. Xendit only shows it once.

Test keys start with `xnd_development_` and live keys with `xnd_production_`.

You don't need the Public Key.

---

## Step 2: Copy the Callback Verification Token

Xendit sends this token with every webhook, so SympleHost knows the message really came from Xendit.

1. Go to **Settings → Developers** and scroll down to the webhooks section.
2. Copy the **Callback Verification Token** (click to reveal it if it's hidden).

The token belongs to the mode you are in (Test or Live). Use the token and key from the same mode.

---

## Step 3: Connect Xendit in SympleHost

1. Click your **profile photo or name** in the top right, then choose **Settings**.
2. Under **Direct Bookings**, click **Payment Gateway**.
3. Pick **Xendit** from the gateway list.
4. Paste your **Secret API Key** and **Callback Verification Token**.
5. Set **Sandbox / test mode**:
   - **Ticked** for a test key (`xnd_development_…`).
   - **Unticked** for a live key (`xnd_production_…`).
6. Click **Connect Xendit**.

SympleHost checks your Secret API Key with Xendit straight away. The Callback Verification Token can only be checked once Xendit sends its first webhook, so copy it carefully.

If the key is accepted, the card shows **Pending webhook**. That is expected: there is one more step.

---

## Step 4: Add the Webhook URL in Xendit

The webhook is how Xendit tells SympleHost that a guest has paid, so bookings confirm automatically.

1. On the Xendit card in SympleHost, copy the URL shown under **One more step — set your webhook URL**.
2. In the Xendit dashboard, go to **Settings → Developers** and scroll down to **Webhook URL**.
3. Find the **Payment Session** row and paste the URL into both of its events:
   - **Payment Session Completed**
   - **Payment Session Expired**
4. Save. You don't need to fill in the other rows (Payments API, Payment Links and so on).

![Xendit Webhook URL settings with the Payment Session Completed and Payment Session Expired rows](/uploads/connect-xendit/04.png)
5. Back in SympleHost, click **I've set the webhook URL — activate**.

The card now shows **Connected**.

---

## Step 5: Set Xendit as Your Active Gateway

Click **Set as active**. The card shows **Active**, and new direct bookings, service orders and payment links now go through Xendit.

Only one online gateway can be connected at a time. If another gateway (for example Stripe or DOKU) is already connected, disconnect it first. The other connect buttons stay locked until you do.

---

## Step 6: Make a Test Payment

Before you share your booking site with guests:

1. In Test mode, make a small booking on your own direct booking site and pay with one of Xendit's test payment methods.
2. Check that the reservation shows as **paid** in SympleHost.
3. On the Xendit card, **Last webhook** should now show a time. That means Xendit is reaching SympleHost.

When the test works, go live:

1. Switch the Xendit dashboard to **Live mode**.
2. Create a live Secret API Key (Step 1), copy the live Callback Verification Token (Step 2) and add the webhook URL again in Live mode (Step 4). Live mode has its own webhook settings.
3. In SympleHost, click **Disconnect**, then connect again with the live key and token, with **Sandbox / test mode unticked**.
4. Click **I've set the webhook URL — activate**, then **Set as active**.

---

## What the Xendit Card Statuses Mean

| Status | What it means | What to do |
| --- | --- | --- |
| **Not connected** | No Xendit keys saved yet. | Follow Steps 1–3. |
| **Pending webhook** | Your API key works, but SympleHost is waiting for you to confirm the webhook. | Add the webhook URL in Xendit (Step 4), then click **I've set the webhook URL — activate**. |
| **Connected** | Xendit is ready but isn't taking payments yet. | Click **Set as active**. |
| **Active** | Guests are paying through Xendit. | Nothing. Check **Last webhook** after your first real payment. |

The card also shows the **Mode** (test or live), so you can check which account is connected.

---

## Troubleshooting

**"Xendit rejected this secret API key."**
The key is wrong, incomplete or has been revoked. Copy the whole key again from **Settings → Developers → API Keys**, or generate a new one.

**"This key doesn't match the mode you selected."**
Live keys start with `xnd_production_` and test keys with `xnd_development_`. Tick **Sandbox / test mode** for a test key and untick it for a live key.

**"We couldn't reach Xendit to check these credentials."**
Xendit didn't respond. This is usually temporary; try again in a few minutes.

**A guest paid, but the reservation still shows unpaid.**
Check these in the Xendit dashboard, in the same mode (Test or Live) that is connected in SympleHost:

- The webhook URL is set for **Payment Sessions** (`payment_session.completed`).
- The **Callback Verification Token** you pasted into SympleHost matches the one on the Webhooks page. If it doesn't, disconnect and connect again with the right token.

**Guests can't see a payment method on the checkout page.**
That method isn't active in your Xendit account. Activate it under **Payment Channels** in the Xendit dashboard.

**Payments fail for some listings.**
Xendit only takes the six currencies listed at the top of this guide. Check the currency of the listing.

**I created a new key or token.**
Disconnect and connect again with the new values. Then click **I've set the webhook URL — activate** again and set Xendit as active.

---

## Related Guides

- [How to Set Up Payments](/getting-started/set-up-payments-stripe/)
- [How to Connect DOKU](/getting-started/connect-doku/)
- [Partial Payments and Deposits](/platform-guides/partial-payments-and-deposits/)
