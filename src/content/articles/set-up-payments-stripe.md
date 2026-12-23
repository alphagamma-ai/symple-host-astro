---
title: How to Set Up Payments
description: Connect the payment gateway available for your country so you can collect payments for direct bookings, services, store items, and payment links.
category: getting-started
section: Set up payments
sectionOrder: 1
tags:
  - Payments
  - Payment Gateway
  - Stripe
  - Razorpay
  - HitPay
  - Doku
  - Xendit
  - Setup
  - Integration
date: '2026-12-07'
draft: false
---

## What Is the Payment Gateway?

Your payment gateway is the processor SympleHost uses to collect money from guests for direct bookings, services, store items, deposits, and payment links. SympleHost creates the checkout, the gateway handles the card or bank details securely, and the money settles into **your own** gateway account.

Depending on your country and account access, you may see **Stripe**, **Razorpay**, **HitPay**, **Doku**, or **Xendit**. If you don't use a gateway, you can share **offline payment** instructions (for example, bank transfer details) instead. Only connect the gateway you are ready to use for real guest payments.

![Payment Gateway page showing Stripe Connect before it is connected](/uploads/set-up-payments-stripe/01.png)

---

## When to Use This

- You accept **direct bookings** (guests booking directly with you, not through Airbnb or Booking.com)
- You sell **services** or **store items** through your guest book
- You want to send **payment links** to guests for additional charges

---

## Before You Start

- **Your plan must include payment gateways.** If it doesn't, you'll see **"Subscription Required"** — "A subscription is required to access payment gateways. Please subscribe to continue." Click **View Billing** to fix this.
- **Only the account owner or an admin who manages finances can change gateways.** Anyone else who opens the page sees: "Only the account owner or an admin who manages finances can connect, disconnect or switch payment gateways."
- **Only one gateway at a time.** If you try to connect a second one you'll see **"Another gateway is connected"** — "You can only have one payment gateway connected at a time. Disconnect [gateway] first to connect this one instead."
- **Your business country decides which gateways you can use.** Check it under **Settings → Company** before you start.

---

## How to Choose and Connect a Gateway

1. Click your **profile photo or name** in the top right, then choose **Settings**.

2. Under the **Direct Bookings** section, click **Payment Methods**.

3. You'll see the **How guests pay** page. Under **Online**, the **Choose your payment provider** grid shows one tile per gateway.

4. Click the tile for the gateway you want. Its setup card opens below the grid.

5. Follow the steps for that gateway below. Stripe sends you through a Stripe login window. The other gateways ask you to copy keys from the provider's dashboard, and Razorpay, Doku, and Xendit also need a webhook URL set up in the provider's dashboard.

6. Click **Set as Active** on the gateway's card. Guests can only pay through the **active** gateway.

Each tile shows a status:

- **Active** — the gateway guests currently pay through
- **Connected** — set up, but not yet the active gateway
- **Not connected** — available for your country, not set up yet
- **Not available** — not offered for your country (the tile can't be selected)

---

## What Each Gateway Needs

| Gateway | Where it's offered | What you enter in SympleHost | Webhook step in the provider dashboard? |
| --- | --- | --- | --- |
| **Stripe** | 40+ countries | Nothing — you log in to Stripe | No |
| **Razorpay** | India | Key ID, Key Secret, Webhook Secret | Yes |
| **HitPay** | Southeast Asia | API Key, Webhook Salt | No |
| **Doku** | Indonesia | Client ID, Secret Key | Yes — a notification URL for each payment method |
| **Xendit** | Southeast Asia | Secret API Key, Callback Verification Token | Yes |

Which gateways appear is configured per country by SympleHost. If a gateway you expect isn't showing for your country, contact SympleHost support.

---

## Stripe

Stripe is the simplest to set up because there are no API keys to copy. Guests can pay in 135+ currencies.

1. Select the **Stripe** tile, then click **Connect with Stripe**.

2. A Stripe window opens. If you already have a Stripe account, log in. If not, Stripe walks you through creating one — you'll need your business details and bank account information.

3. When you finish, the window shows **"Connected Successfully"** and closes automatically.

4. Back in SympleHost, check the connection details on the Stripe card: **Account Status**, **Charges Enabled**, **Payouts Enabled**, and **Connected** date.

   ![Stripe connected but pending final setup in SympleHost](/uploads/set-up-payments-stripe/02.png)

5. If the account shows **Pending** or **Restricted**, click **Open Stripe Dashboard** and finish the verification Stripe asks for. Guests can't pay successfully until **Charges Enabled** shows **Yes**.

6. Click **Set as Active**.

Once Stripe is fully ready, the card shows **Active** with charges and payouts enabled.

![Stripe active with charges and payouts enabled](/uploads/set-up-payments-stripe/03.png)

From the Stripe card you can also **Open Stripe Dashboard** (transactions, refunds, payouts, disputes) or **Disconnect** (you'll be asked to confirm).

If the card shows **"Guests may not recognise your charges"**, your Stripe statement descriptor is missing or too short. In Stripe, open **Settings → Business details → Public details → Statement descriptor** and enter your business name (5 to 22 characters).

---

## Razorpay

Razorpay collects payments in India by UPI, cards, netbanking, and wallets. Funds settle directly to your own Razorpay account.

1. Select the **Razorpay** tile, then click **Connect Razorpay**. A setup panel opens with two steps.

2. **API keys.** In your Razorpay Dashboard, go to **Account & Settings → API Keys → Generate Key**. Paste the **Key ID** and **Key Secret** into SympleHost. The Key Secret is shown only once, so copy it right away.

3. Tick **Test mode keys (rzp_test_…)** only if you're testing. Live keys start with `rzp_live_`.

4. **Webhook.** In your Razorpay Dashboard, go to **Account & Settings → Webhooks → Add New Webhook**:
   - In **Webhook URL**, paste the URL shown in the SympleHost panel (use the copy button).
   - Under **Active Events**, tick `payment_link.paid` and `payment.failed`.
   - In **Secret**, type any secret you like (Razorpay doesn't create one) and keep a copy.
   - Click **Create Webhook**.

5. Paste the same secret into **Webhook Secret** in SympleHost, then click **Connect Razorpay**.

6. The card shows **Pending webhook**. Once you've created the webhook in Razorpay, click **I've set the webhook URL — activate**.

7. Click **Set as active**.

Test and live modes have separate keys and separate webhooks in Razorpay — set both up in the same mode.

For screenshots of each step, a short video, a test payment, going live and troubleshooting, see [How to Connect Razorpay](/getting-started/connect-razorpay/).

---

## HitPay

1. Select the **HitPay** tile.

2. Enter your **API Key** and **Webhook Salt** from the HitPay dashboard. Click **Where do I find these credentials?** on the card for a direct link. Don't have an account yet? The card also links to HitPay sign-up.

3. Click **Connect HitPay**.

4. Click **Set as Active**.

If the card shows a **Sandbox** badge, you connected with test credentials and no real money will move. Disconnect and reconnect with your live credentials.

---

## Doku

Doku collects payments from Indonesian guests on one hosted checkout page: Virtual Account (BCA, BRI, Mandiri…), e-wallets (OVO, DANA, GoPay, ShopeePay, LinkAja), QRIS, credit cards, and over-the-counter retail. Doku settles in IDR to your registered Indonesian bank account.

1. Select the **Doku** tile.

2. Enter your **Client ID** (it looks like `MCH-0001-10791114622547`) and **Secret Key** from DOKU Back Office. The secret key is stored encrypted and is never shown again after you save it.

3. Tick **Sandbox mode** only if you're testing. The mode must match where your credentials were issued.

4. Click **Connect Doku**.

5. The card shows **Setup incomplete** and a notification URL. Doku has no API for setting notification URLs, so in DOKU Back Office go to **Settings → Payment Settings** and paste the URL into **each payment method you've enabled** (VA, e-wallet, QRIS, cards, OTC). The card has an **Open Doku Back Office** button.

6. Click **I've pasted the URL — activate**.

7. Click **Set as active gateway**.

For where to find the keys in DOKU Back Office, business verification, a test payment and troubleshooting, see [How to Connect DOKU](/getting-started/connect-doku/).

---

## Xendit

Xendit collects payments in Southeast Asia by Virtual Account, e-wallets, QRIS, and cards.

1. Select the **Xendit** tile.

2. Enter your **Secret API Key** from Xendit (**Settings → Developers → API Keys**). Live keys start with `xnd_production_`, test keys with `xnd_development_`.

3. Enter your **Callback Verification Token** from the Xendit dashboard under **Settings → Developers → Webhooks**. The Public Key is not needed.

4. Tick **Sandbox / test mode** only if you're using a test key.

5. Click **Connect Xendit**.

6. The card shows **Pending webhook**. In the Xendit dashboard (**Settings → Developers → Webhooks**), add a webhook for the **Payment Sessions** events — `payment_session.completed` and `payment_session.expired` — pointing at the URL shown on the card.

7. Click **I've set the webhook URL — activate**.

8. Click **Set as active**.

For creating the key in Xendit, test vs live mode, payment channels, a test payment and troubleshooting, see [How to Connect Xendit](/getting-started/connect-xendit/).

---

## Webhooks and Activation

For **Razorpay**, **Doku**, and **Xendit**, **Set as active** stays greyed out until either the provider sends its first webhook or you click the **I've set the webhook URL — activate** (Doku: **I've pasted the URL — activate**) button on the card. Only click that button once the URL really is saved in the provider's dashboard: if it isn't, guests can pay but SympleHost won't hear about it, and bookings won't update automatically.

Each of these cards shows **Mode** (sandbox or production), **Last webhook**, and **Connected** so you can confirm webhooks are arriving after your first real payment.

If you connected a gateway but haven't set any gateway as active, the page shows **"No Active Gateway Selected"** — "You have connected payment gateway(s), but none is set as active. Guests will not be able to complete payments until you select an active gateway."

---

## Offline Payments (Bank Transfer or Other)

If you don't use a payment gateway, you can share payment instructions on your quotes instead. The **Bank transfer or other** card is under **Offline payments** on the same page.

1. Turn on **Accept offline payments**.
2. Fill in either or both:
   - **Payment link (optional)** — any URL where guests can pay you: a Stripe Payment Link, Wise, PayPal.me, or your own checkout page
   - **Payment instructions (optional)** — free-form text such as bank name, account holder, IBAN or account number, and reference, shown exactly as you type it on the quote and PDF
3. Choose **Hold dates while waiting for payment** (1–14 days).
4. Click **Save**.

You must add a payment link or instructions before you can turn offline payments on.

**No automatic reconciliation.** Offline payments are not confirmed automatically. Check your own account for each payment and confirm the booking yourself once the money has arrived.

Offline payment details are shown to guests **only while no payment gateway is connected**. When a gateway is connected the card shows "Not shown to guests while a payment gateway is connected", so guests never see two ways to pay.

---

## Other Settings on This Page

- **Payment terms** — a free-form policy shown on the public quote and PDF whenever it's saved, whichever gateway you use. For example: "Payment due 7 days before check-in."
- **Reservation hold** — how long a guest checkout holds the dates while the guest pays (1–30 minutes, default 30). A 5-minute buffer is added automatically. Some gateways need a longer checkout window: Stripe and HitPay 30 minutes, Razorpay 15, Xendit 10. A shorter value is raised to the connected gateway's minimum.
- **Payment links** — how long payment links you send to guests stay valid, from 1 hour to 7 days (default 3 days). This doesn't change checkout on your booking website.
- **Monthly invoices** — turn on **Bill long stays monthly** to bill direct stays of 28+ nights with one invoice per stay month, with optional email reminders to tenants.

Reservation hold, payment links, and monthly invoices appear once your plan includes payment gateways.

---

## What to Configure After Payments

Payments are only one part of direct booking readiness. Also review:

- **Settings → Direct Bookings → Deposits** (see [Managing Partial Payments and Deposits](/platform-guides/partial-payments-and-deposits/))
- **Settings → Direct Bookings → Cancellation Policy**
- **Settings → Direct Bookings → Fees & Taxes** (see [How to Set Up Fees and Taxes for Direct Bookings](/platform-guides/set-up-fees-and-taxes/))
- **Settings → Direct Bookings → Guest Contact**
- **Settings → Direct Bookings → Host Profile & Contact**

Do this before you publish a direct booking website or send payment links to guests.

---

## Troubleshooting

### I don't see Payment Methods in Settings
It's under **Direct Bookings** inside Settings. If it's still missing, it's a role issue — payment settings are only available to the **Account Owner** and admins who manage finances. Ask your account owner to update your role under **Settings → Team Members**.

### "No Payment Gateways Available"
"No payment gateways are currently available for your country. Please contact support if you believe this is an error." Check that your country is set correctly under **Settings → Company**, then contact SympleHost support if it still looks wrong.

### Another gateway is locked
Only one gateway can be connected at a time. **Disconnect** the current gateway first, then connect the new one. Disconnecting doesn't affect payments you've already taken — those stay in the provider's own dashboard.

### The "Set as Active" button is greyed out
- **Stripe** — **Charges Enabled** is "No". Finish your Stripe setup in the Stripe Dashboard.
- **Razorpay, Doku, or Xendit** — the webhook step isn't done. Set up the webhook or notification URL in the provider's dashboard, then click the **activate** button on the card.

### Payments succeed but the booking doesn't update
That's usually a webhook problem. Check **Last webhook** on the gateway card. If it says "Never" or the date is old, check that the URL and events in the provider's dashboard match what SympleHost shows, and that the webhook is set up in the same mode (test or live) as your keys.

### SympleHost says my credentials were rejected or don't match the mode
Copy the keys again from the provider's dashboard, and make sure the sandbox / test mode box matches the key: Razorpay test keys start with `rzp_test_`, Xendit test keys with `xnd_development_`. If SympleHost says it couldn't reach the provider, try again in a moment.

### Stripe says "Charges Enabled: No" or "Payouts Enabled: No"
Your Stripe account setup isn't complete. Click **Open Stripe Dashboard** and check for pending verification steps — Stripe sometimes needs additional identity or banking documents.

### Payouts aren't arriving in my bank account
Payouts are handled by your gateway, not by SympleHost. Stripe typically takes 2–7 business days for the first payout, then pays out on a rolling schedule. Check your provider's dashboard for payout status and any holds.

### My gateway shows a "Sandbox" or "Test" badge
You connected with test credentials, so no real money will move. Disconnect and reconnect with your live credentials before guests pay.

### Guests paid offline but SympleHost did not update automatically
Offline payments do not reconcile automatically. Confirm the money arrived in your bank or provider account, then update the reservation or payment status manually.

---

## Related Articles

- [How to Manage Bookings & Your Calendar](/platform-guides/manage-bookings-and-calendar/)
- [Managing Partial Payments and Deposits](/platform-guides/partial-payments-and-deposits/)
- [How to Create and Manage Quotes](/platform-guides/how-to-create-and-manage-quotations/)
- [How to Add a Direct Booking](/platform-guides/adding-direct-bookings/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [Adding a Listing Manually](/getting-started/adding-a-listing-manually/)
