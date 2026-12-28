---
title: 'Set Up Monthly Rentals: With or Without an OTA'
description: An easy guide to renting by the month in SympleHost. Follow one path if guests book with you directly, and another if they book on Airbnb, Booking.com or another site.
category: platform-guides
section: Bookings & reservations
sectionOrder: 5
tags:
  - Monthly rentals
  - Long stays
  - Reservations
  - Listings
date: '2026-12-28'
draft: false
---

You can run monthly rentals in SympleHost even if your place isn't on Airbnb or Booking.com. These booking sites are called OTAs (online travel agencies).

![Two ways to run monthly rentals. Without an OTA: add your property, set the monthly rent, turn on monthly invoices, add each booking yourself. With an OTA: connect your booking site, set minimum nights, add a long-stay discount, bookings arrive on their own](/uploads/manage-monthly-rentals/with-or-without-an-ota.webp)

**Which path is mine?**

- Guests call, email, message or use your own website: [Without an OTA](#without-an-ota)
- Guests book on Airbnb, Booking.com or another site: [With an OTA](#with-an-ota)
- Both: do **Without an OTA** first, then **With an OTA**. Use the same property for both.

⚠️ **Check your local rules first.** Rental laws differ by place. SympleHost doesn't check if you need a license.

---

## Without an OTA

### 1. Add Your Property

1. Click **Listings**, then **New Property**.
2. Choose **Manual**.
3. Fill in the basics and click **Create draft and continue**.
4. Add your photos, description and a nightly rate.

![The New Property screen, with Use AI Co-Host, Manual and Import from Airbnb](/uploads/getting-started/new-property.webp)

You can leave it as a draft for now. For more detail, see [Adding a Listing Manually](/getting-started/adding-a-listing-manually/).

### 2. Set the Monthly Rent

1. Open the property and click **Long stays**.
2. Under **Monthly rent**, enter your price.
3. Click **Save**.

This price is used for direct stays of 28 nights or more. Extra days are charged as a share of the month. With a rent of $1,500, one month and 10 days costs $2,000 before fees and taxes. This example uses **From the check-in date**, which you choose in step 3.

![The Long stays tab with 1500 typed in the Property rent field under Monthly rent, and the Save button](/uploads/manage-monthly-rentals/monthly-rent.webp)

### 3. Turn On Monthly Invoices

Do this **before** you add a booking, so the guest is billed month by month.

1. Stay on the **Long stays** tab.
2. Under **Monthly invoices**, turn on **Bill long stays monthly**.
3. Choose **From the check-in date** or **Calendar months**.
4. Set the due date and click **Save**.

**Calendar months** also changes the price of a part month. It's the rent, divided by the days in that month, times the nights stayed. For example, 10 nights in March at $1,500 a month costs $483.87.

![Monthly invoices with Bill long stays monthly turned on, and the choice between From the check-in date and Calendar months](/uploads/manage-monthly-rentals/monthly-invoices-setting.webp)

SympleHost emails tenants a reminder before the due date, and another if they pay late. You can change or turn off reminders here.

### 4. Add a Booking

1. Click **Calendars** and open the **Properties** tab.
2. Click **New reservation**.
3. Choose the property and add the guest.
4. Set the move-in and move-out dates. **Pricing** should show **Monthly rent**.
5. If they have already paid you something, choose **Record money received**.
6. Click **Create & confirm**.

![The New reservation panel for a stay from 1 February to 1 April, with Pricing showing Monthly rent: 2 months, 3,000 pounds](/uploads/manage-monthly-rentals/new-monthly-reservation.webp)

The panel shows the total for the whole stay. With monthly invoices on, the guest is billed one month at a time.

💡 If you added the guest's email, they get a confirmation email when you confirm.

Open the reservation to see one invoice for each month. You can download it, email it or copy a link for the guest.

![A reservation with two monthly invoices of 1,500 pounds each, for February and March](/uploads/manage-monthly-rentals/monthly-invoices-created.webp)

Tenants can pay online if you have [connected a payment provider](/getting-started/set-up-payments-stripe/). If they pay by cash or bank transfer, record it on the reservation.

---

## With an OTA

### 1. Connect Your Booking Site

If the property is only on Airbnb so far, import it. If it's already in SympleHost, connect it in **Channel Manager**. See [Connect OTA Channels](/getting-started/import-listings-from-ota/).

### 2. Set the Minimum Nights

1. Open **Channel Manager** and click the **Listing mapping** tab.
2. Click your listing.
3. Set **Minimum nights** for that site, such as 28 or 30, and save.

![The Airbnb card for a listing, with the Markup, Minimum nights and Maximum nights fields](/uploads/manage-monthly-rentals/ota-minimum-nights.webp)

If you leave it blank, the property's own minimum is used. See [Check a Listing's Settings for Each OTA](/platform-guides/check-listing-settings-per-ota/).

### 3. Set Your Long-Stay Price

**Your monthly rent isn't sent to Airbnb as a monthly price.** To offer a lower price for long stays on Airbnb:

1. Open the property and click **Manage** → **Airbnb settings**.
2. On the **Price** tab, find **Length-of-stay discounts**.
3. Click **+ Add discount rule** and save.

![The Airbnb Price tab with Length-of-stay discounts and the Add discount rule button](/uploads/manage-monthly-rentals/airbnb-long-stay-discount.webp)

Then check the price on Airbnb for a 30-night stay.

### 4. Let Bookings Come In

New bookings appear on your calendar and block those dates. The booking site's own price and payment rules apply, so SympleHost doesn't create monthly invoices for these stays.

---

## Features That Matter

![Features for monthly stays. Direct bookings only: monthly rent, monthly invoices and payment reminders. Direct and OTA bookings: in-stay cleaning, extension check and one calendar](/uploads/manage-monthly-rentals/features-that-matter.webp)

| Feature | Without an OTA | With an OTA |
|---|---|---|
| **Monthly rent** | Yes | No, use a discount |
| **Monthly invoices and reminders** | Yes | No |
| **In-stay cleaning** | Yes | Yes |
| **Extension check** | Yes | Yes |
| **One calendar** | Yes | Yes |

**In-stay cleaning** and **Extension check** are in the **Long stays** tab. They work on confirmed stays of 28 nights or more.

- **In-stay cleaning** plans a clean every week, every 2 weeks or every 4 weeks.
- **Extension check** reminds you before the stay ends. The tenant only gets a message when you press **Send**.

![In-stay cleaning turned on, with a weekly linen and towel clean and a weekly towel-only clean](/uploads/manage-monthly-rentals/in-stay-cleaning.webp)

---

## Common Problems

**The price isn't using my monthly rent.** Check that the stay is direct, is at least 28 nights, and that the rent is saved.

**I can't enter a monthly rent.** If you see **Remove the monthly discount to set a rent**, remove the property's monthly discount first.

**No monthly invoices were created.** The stay must be direct, confirmed and at least 28 nights, with **Bill long stays monthly** on. An open payment request for the balance also stops them.

**I don't see Monthly invoices.** It may not be in your plan. Contact support and we'll check.

---

## Related Articles

- [Adding a Listing Manually](/getting-started/adding-a-listing-manually/)
- [Creating a Reservation Manually](/platform-guides/creating-a-reservation-manually/)
- [Connect OTA Channels](/getting-started/import-listings-from-ota/)
- [How to Set Up Housekeeping](/platform-guides/set-up-housekeeping/)
