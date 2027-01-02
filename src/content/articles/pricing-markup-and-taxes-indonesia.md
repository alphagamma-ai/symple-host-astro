---
title: 'What Price Should I Set? Markup, OTA Fees and Taxes in Indonesia'
description: How your SympleHost price becomes the guest price and your payout. Work out the markup that covers OTA commission, and see what to check for PBJT, with a worked example in Rupiah.
category: platform-guides
section: Listings & pricing
sectionOrder: 3
tags:
  - Pricing
  - Markups
  - Taxes
  - Indonesia
  - Airbnb
  - Booking.com
date: '2027-01-02'
draft: true
---

**The short answer:** set your base price to the amount you want to earn per night. Then add a markup for each OTA (online travel agency, such as Airbnb or Booking.com) to cover its commission. Handle tax separately.

SympleHost sends each OTA your price plus your markup. It does not add commission, tax or cleaning fees to that price for you.

---

## Who Handles What?

| Item | Added automatically? | What you do |
| --- | --- | --- |
| **OTA commission** | No. The OTA takes it from your payout. | Add a **markup** for each OTA in SympleHost. |
| **Local accommodation tax (PBJT)** | Don't assume so. You are responsible for it. | Check the tax settings on each OTA. |
| **Cleaning and other fees** | No | Set them up for each OTA. |

---

## Example: A Rp 350,000 Room on Airbnb

You want to earn Rp 350,000 per night. In this example, Airbnb's host fee is 15.5%.

| | No markup | 18.3% markup |
| --- | --- | --- |
| Your base price | Rp 350,000 | Rp 350,000 |
| Price sent to Airbnb | Rp 350,000 | Rp 414,050 |
| Airbnb's fee (15.5%) | − Rp 54,250 | − Rp 64,178 |
| **You receive, before tax** | **Rp 295,750** | **Rp 349,872** |

Without a markup, you earn about Rp 54,000 less per night than you planned.

---

## Work Out Your Markup

A 15% commission needs more than a 15% markup, because the OTA takes its commission from the higher price.

**Markup % = commission ÷ (100 − commission) × 100**

| OTA commission | Markup to enter |
| --- | --- |
| 3% | 3.1% |
| 15% | 17.6% |
| 15.5% | 18.3% |
| 18% | 22% |
| 20% | 25% |

⚠️ **Important:** use your own rate, not a guess.

- **Airbnb:** most hosts on its single fee pay 15.5%. Some hosts still pay 3%, and Airbnb says those using property management software will move to the single fee on 9 March 2027. Check a recent payout to see your rate. If you pay 3% now, raise your Airbnb markup to about 18.3% when your account moves to the single fee.
- **Booking.com and other OTAs:** use the commission in your contract.

---

## Enter the Markup in SympleHost

1. Click **Listings** in the sidebar.
2. Click **Channel Manager** at the top right.
3. Open the **Listing mapping** tab and click your listing.
4. Find the card for the OTA and enter the percentage in **Markup**. Type the number only, with a point for decimals, such as **18.3**.
5. Check the preview line. It shows your base price and the price per night on that OTA.
6. Click **Save changes**.

![Listing panel showing the Airbnb card with the Markup field and the preview line with the base price and the final price per night](/screenshots/set-channel-markups/03-listing-panel-markup.png)

Repeat this for each OTA and each listing. For more detail, see [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/).

---

## Handle PBJT (Local Accommodation Tax)

PBJT is a local tax on guest stays. Your regency or city sets the rate, up to 10%. Airbnb says the host is responsible for collecting it and paying it to the local tax office (Bapenda).

There are two ways to show it to guests:

- **Added on top:** the guest sees the tax as a separate amount. Your nightly price stays the same.
- **Included in your price:** the guest pays one price, and the tax comes out of it. Your price needs to be higher to cover it.

The markup table above covers commission only. If tax is included in your price, that markup is not enough. Ask your tax adviser how much more to add.

Use one or the other, so guests don't pay the tax twice.

**Example, added on top at 10%:** the Airbnb price is Rp 414,050. The tax is Rp 41,405, so the guest pays Rp 455,455. Set the tax amount aside, because it is not your income.

### Check It on Airbnb

1. In SympleHost, go to **Listings** and open the property.
2. Click **Manage**, then **Airbnb settings**.
3. On the **Price** tab, find **Occupancy taxes**.

You can see any taxes already set up here. If Airbnb allows you to add one for your listing:

1. Click **Add tax** and choose the **Tax type**.
2. Change **Charged** to **Percent per reservation**. It starts as **Flat per night**, so typing 10 without changing it means Rp 10 per night, not 10%.
3. Enter your rate in **Amount**.
4. Under **Applies to**, tick what the tax covers, such as **Base price** and **Cleaning fee**.
5. Tick the box to confirm the details are correct, then save.

Confirm the rate, the tax type and what it applies to with your tax adviser before you save.

### Check It on Booking.com and Other OTAs

Log in to the OTA and open its tax settings. Check whether tax is **included** in your price or **added** to it. If you're not sure, ask the OTA's support team.

💡 **Tip:** **Settings** → **Fees & Taxes** in SympleHost covers direct bookings only. It does not change tax on Airbnb or Booking.com.

---

## Checklist Before You Go Live

- [ ] My base price is what I want to earn per night
- [ ] I know the commission for each OTA
- [ ] Each OTA has its own markup
- [ ] I have confirmed my PBJT rate with Bapenda or a tax adviser
- [ ] I know whether tax is included or added on each OTA
- [ ] I have checked one date on each OTA as a guest would see it

---

## Common Questions

### Do I need to work out a different price for every OTA?

No. Keep one base price in SympleHost and give each OTA its own markup.

### Is the OTA's commission the same as tax?

No. Commission is what the OTA charges you for the booking. Tax is money you collect from guests and pay to the government.

### Does Airbnb's fee apply to my cleaning fee too?

Yes. Airbnb charges its fee on the nightly price plus the fees you add, but not on taxes.

### Why is the guest's price different from the price in SympleHost?

The guest's price can include your markup, tax, cleaning fees, and any discounts running on that OTA. Compare the same date and number of guests.

---

This guide is general information, not tax advice. Tax rules differ by area and can change. Confirm yours with Bapenda or a tax adviser.

**Sources:** [Airbnb: tax information for hosts in Indonesia](https://www.airbnb.com/help/article/3242), [Airbnb: service fees](https://www.airbnb.com/help/article/1857), [Airbnb: changes to service fees](https://www.airbnb.com/resources/hosting-homes/a/simplifying-airbnb-service-fees-746). Checked 2 January 2027.

## Related Articles

- [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)
- [How to Check a Listing's Settings for Each OTA](/platform-guides/check-listing-settings-per-ota/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [How to Set Up Fees and Taxes for Direct Bookings](/platform-guides/set-up-fees-and-taxes/)
