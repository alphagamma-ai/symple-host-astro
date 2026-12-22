---
title: How to Connect DOKU
description: Connect your DOKU account so Indonesian guests can pay for direct bookings by virtual account, e-wallet, QRIS, card or convenience store, with the money settled in IDR to your own bank.
category: getting-started
section: Set up payments
sectionOrder: 2
tags:
  - Payments
  - Payment Gateway
  - DOKU
  - Indonesia
date: '2026-12-22'
draft: false
---

## What You Get with DOKU

DOKU is an Indonesian payment gateway. Once it is connected, guests who book directly with you pay on DOKU's checkout page, using:

- **Virtual Account** (BCA, BRI, Mandiri and other banks)
- **E-wallets** (OVO, DANA, GoPay, ShopeePay, LinkAja)
- **QRIS**
- **Credit and debit cards**
- **Convenience stores** (Alfamart, Indomaret)

DOKU is your merchant of record. The money goes straight to your Indonesian bank account on DOKU's settlement schedule. SympleHost takes no commission; you only pay DOKU's transaction fees.

DOKU accepts **IDR only**. If your listings are priced in another currency, use a different gateway (for example, [Xendit](/getting-started/connect-xendit/)).

---

## Before You Start

You need:

- A **DOKU business account**. Sign up at [dashboard.doku.com](https://dashboard.doku.com/bo/login).
- Your **Client ID** and **Secret Key** from DOKU Back Office.
- **Payment Gateway** enabled on your SympleHost plan. If the DOKU card says *Payment gateway disabled*, contact SympleHost support.

**Before taking real payments, finish DOKU's business verification.** DOKU asks for business details and documents (for a company: NIB, deed of establishment, NPWP and the director's ID; for an individual: KTP and a selfie with it). Verification can take up to 48 hours. Until you are verified, DOKU only allows a handful of test transactions and holds settlement to your bank.

---

## Step 1: Get Your Client ID and Secret Key

1. Log in to **DOKU Back Office** and click **Settings** in the left menu.
2. Under **Account**, click **API Keys**.

![DOKU Back Office Settings page, with API Keys under Account and each payment method under Payment Settings](/uploads/connect-doku/01.png)

3. Click **Copy Client ID**. The Client ID starts with `BRN-` (older accounts may start with `MCH-`).
4. Next to **Active Secret Key**, click **Reveal Key**. DOKU emails you a 6-digit code; enter it, and the key is shown for 30 seconds. Click **Copy Secret Key** straight away.

![DOKU API Keys page showing the Client ID, Active Secret Key and Reveal Key buttons](/uploads/connect-doku/02.png)

You only need the **Client ID** and **Active Secret Key**. Leave the API Key, DOKU Public Key and Merchant Public Key as they are.

DOKU has two separate environments:

- **Sandbox**: for testing. No real money moves.
- **Production**: your live account, where guests pay for real.

Each environment has its own Client ID and Secret Key. Note which one you copied, because you need to tell SympleHost in the next step.

---

## Step 2: Connect DOKU in SympleHost

1. Click your **profile photo or name** in the top right, then choose **Settings**.
2. Under **Direct Bookings**, click **Payment Gateway**.
3. Pick **Doku** from the gateway list.
4. Paste your **Client ID** and **Secret Key**.
5. Set **Sandbox mode**:
   - **Ticked** (the default) if you copied **sandbox** keys.
   - **Unticked** if you copied **production** keys.
6. Click **Connect Doku**.

SympleHost checks your keys with DOKU straight away. If they are accepted, the card shows **Setup incomplete**. That is expected: there is one more step.

Your Secret Key is stored encrypted and is never shown again after you save it.

---

## Step 3: Add the Notification URL in DOKU Back Office

DOKU tells SympleHost when a guest has paid by calling a **notification URL**. DOKU has no way for SympleHost to set this for you, so you paste it into DOKU yourself, once for **each payment method** you have switched on.

1. On the DOKU card in SympleHost, copy the URL shown under **One more step in Doku Back Office**. It is `https://platform.symplehost.ai/api/v1/webhooks/payments/doku`.
2. In **DOKU Back Office**, click **Settings**. The **Payment Settings** column lists each payment method: **Credit Card**, **Virtual Account**, **Convenience Store**, **e-Wallet**, **QRIS** and others.
3. Open each payment method you have switched on and paste the URL into its notification URL. For example, for cards: click **Credit Card**, open the **Payment Configuration** tab, click **Edit** under **Payment Notification URL**, paste the URL and save.
4. Back in SympleHost, click **I've pasted the URL — activate**.

![DOKU Credit Card settings, Payment Configuration tab, with the SympleHost URL in Payment Notification URL](/uploads/connect-doku/03.png)

The card now shows **Connected**.

If you skip a payment method, guests who pay with it will be charged, but SympleHost won't hear about the payment and the booking will not confirm automatically.

---

## Step 4: Set DOKU as Your Active Gateway

Click **Set as active gateway**. The card shows **Active**, and new direct bookings, service orders and payment links now go through DOKU.

Only one online gateway can be connected at a time. If another gateway (for example Stripe) is already connected, disconnect it first. The other connect buttons stay locked until you do.

---

## Step 5: Make a Test Payment

Before you share your booking site with guests:

1. With **Sandbox mode** on, make a small booking on your own direct booking site and pay with one of DOKU's sandbox test methods.
2. Check that the reservation shows as **paid** in SympleHost.
3. On the DOKU card, **Last webhook received** should now show a time instead of *Never*. That means DOKU is reaching SympleHost.

When the test works, go live:

1. Click **Disconnect** on the DOKU card.
2. Connect again with your **production** Client ID and Secret Key, with **Sandbox mode unticked**.
3. Repeat Step 3 in your **production** Back Office (the notification URLs are set separately for each environment), then click **I've pasted the URL — activate** and **Set as active gateway**.

---

## What the DOKU Card Statuses Mean

| Status | What it means | What to do |
| --- | --- | --- |
| **Not connected** | No DOKU keys saved yet. | Follow Step 2. |
| **Setup incomplete** | Your keys work, but SympleHost is waiting for you to confirm the notification URL. | Paste the URL into DOKU Back Office (Step 3), then click **I've pasted the URL — activate**. |
| **Connected** | DOKU is ready but isn't taking payments yet. | Click **Set as active gateway**. |
| **Active** | Guests are paying through DOKU. | Nothing. Check **Last webhook received** after your first real payment. |

The card also shows the **Mode** (Sandbox or Production) and a masked copy of your Client ID, so you can check which account is connected.

---

## Troubleshooting

**"Doku rejected these credentials."**
The Client ID or Secret Key is wrong, or they don't match the Sandbox mode box. Sandbox keys only work with **Sandbox mode** ticked, and production keys only with it unticked. Copy both values again from the same environment in DOKU Back Office.

**"We couldn't reach Doku to check these credentials."**
DOKU didn't respond. This is usually temporary; try again in a few minutes.

**A guest paid, but the reservation still shows unpaid.**
The notification URL is probably missing for the payment method the guest used. In DOKU Back Office, open **Settings → Payment Settings** and check that every enabled method has the SympleHost URL as its Notification URL. Also make sure you set it in the same environment (sandbox or production) that is connected in SympleHost.

**Payments fail for bookings priced in another currency.**
DOKU only takes IDR. Price your listings in IDR, or use a gateway that supports your currency.

**I changed my DOKU keys.**
Disconnect and connect again with the new keys. If the card shows **Setup incomplete**, check the notification URLs and click **I've pasted the URL — activate** again. Then set DOKU as active.

---

## Related Guides

- [How to Set Up Payments](/getting-started/set-up-payments-stripe/)
- [How to Connect Xendit](/getting-started/connect-xendit/)
- [Partial Payments and Deposits](/platform-guides/partial-payments-and-deposits/)
