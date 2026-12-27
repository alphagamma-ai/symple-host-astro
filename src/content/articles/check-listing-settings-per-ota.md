---
title: How to Check a Listing's Settings for Each OTA
description: See a listing's booking window, sync switch, markup, and minimum and maximum nights for each OTA in Channel Manager, and open the per-OTA Settings panel to check price settings.
category: platform-guides
section: Listings & pricing
sectionOrder: 4
tags:
  - Channel Manager
  - Listings
  - Pricing
  - Airbnb
  - Markups
date: '2026-12-27'
draft: false
---

## Where to Find a Listing's OTA Settings

Each listing has settings that apply to one OTA (online travel agency) at a time, such as its markup or minimum nights on that OTA. You can check them in two places:

- **Channel Manager → Listing mapping tab:** one panel per listing, with a card for each OTA the listing is mapped to.
- **The property itself:** more detailed settings for Airbnb.

This guide uses Airbnb as the example. Option 1 works the same way for your other OTAs.

## Open Channel Manager

1. Click **Listings** in the sidebar.
2. Click **Channel Manager** at the top right of the page.

![Listings Properties page with an arrow pointing to the Channel Manager button, next to Linked Calendars and New Property](/screenshots/check-listing-settings-per-ota/01-listings-channel-manager-button.png)

Channel Manager has two tabs: **Channels** and **Listing mapping**.

## Option 1: Check Settings from the Listing Mapping Tab

### Open the Listing

1. Click the **Listing mapping** tab.
2. Find the listing. You can use **Search by title** or **Filter**.
3. Click the listing's row. The arrow at the end of the row opens it.

The table shows each listing's **Title**, its **Channels**, and its **Booking window**. A listing that is not on any OTA shows **Not mapped**. The legend at the top right explains the status colours: **Syncing**, **Mapped, not syncing**, and **Needs attention**.

![Channel Manager Listing mapping tab with columns Title, Channels, and Booking window, and an arrow pointing to the chevron at the end of the Airbnb flat row](/screenshots/check-listing-settings-per-ota/02-listing-mapping-tab.png)

### Read the Listing Panel

The panel opens with the listing name and location at the top.

![Listing panel for Airbnb flat showing the summary bar, the BOOKING WINDOW card set to 30 days, the Airbnb card with Re-sync, Listing ID, the Syncing to Airbnb switch, Markup, Minimum nights and Maximum nights fields, "Not on Booking.com yet." with Map in Channels, and the Close and Save changes buttons](/screenshots/check-listing-settings-per-ota/03-listing-panel.png)

**Summary bar.** Shows how many channels the listing is syncing to, for example **Syncing to 1 of 1 channels**. It also shows the listing's base rate and default stay, for example **Base rate £600 / night · Listing default stay 30–1125 nights**.

**BOOKING WINDOW.** Use the **Limit how far ahead guests can book** switch to cap how far ahead guests can book. The card notes that it **Applies to every channel below.** Choose the period in the **Number of months** dropdown, for example **30 days**. The card then tells you the last open date, for example **Calendar open until Nov 6, 2026. Later dates are closed on every channel.**

**CHANNELS.** Each OTA the listing is mapped to has its own card. The Airbnb card shows:

- A status badge, such as **Live**, and when it last synced, such as **Synced about 6 hours ago**.
- A **Re-sync** button.
- The **Listing ID** on that OTA, with a copy icon.
- The **Syncing to Airbnb** switch.
- **Markup** (%), **Minimum nights**, and **Maximum nights** for this OTA.
- A preview line, such as **£600 base → £1,380 per night on Airbnb** and **50–60 nights**.

### About the Syncing Switch

The panel describes what turning the switch off does:

> Off stops syncing rates and availability to Airbnb. The listing on Airbnb stays open with the last values sent — close it or block dates on Airbnb to stop bookings.

So turning sync off does not close the listing on the OTA. Guests can still book it there. To stop bookings, close the listing or block the dates on the OTA itself.

### Markup and Minimum and Maximum Nights

- **Markup** is the percentage added to the rate for this OTA only. For how to set it, see [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/).
- **Minimum nights** and **Maximum nights** apply to this OTA only. If you leave them blank, the listing default is used. The panel footer says: **Blank minimum / maximum nights use the listing default.**

Check the preview line after you change a value. In the example, a **£600** base with a **130%** markup gives **£1,380 per night on Airbnb**, with a stay of **50–60 nights**.

### OTAs the Listing Is Not On

If the listing is not mapped to an OTA, the panel shows a line such as **Not on Booking.com yet.** with a **Map in Channels** button.

### Save Your Changes

Click **Save changes** to save, or **Close** to leave the panel.

## Option 2: Check Airbnb Settings from the Property

1. Go to **Listings** and open the property.
2. Click **Manage**, then **Airbnb settings**. You only see this if the property is connected to Airbnb.

There are six tabs: **Price**, **Availability**, **Booking**, **Checkout tasks**, **Promotions** and **Content**.

The same **Manage** menu also has the settings from Option 1, for every OTA.

### Check the Price Tab

**CURRENCY & BASE PRICES**

- **Currency**
- **Default daily price**. The hint says: **Your SympleHost calendar prices override this on Airbnb day by day.**
- **Weekend price**
- **Guests included**
- **Price per extra guest**. The hint says: **Per guest per night beyond the included count. 0 = no extra charge.**

**LENGTH-OF-STAY DISCOUNTS**

- Click **+ Add discount rule** to add a discount rule.

A **STANDARD FEES** section follows below.

The **Price** tab also has **Occupancy taxes**. The **Promotions** tab turns some of Airbnb's own promotions on or off.

## Discounts You Set in Airbnb

Discounts and promotions you set up inside Airbnb itself, such as Airbnb's **Top-rated guests discount**, are not removed when you connect. You can manage some of them in the **Promotions** tab. See [How to Manage Airbnb-Specific Discounts](/platform-guides/manage-airbnb-specific-discounts/).

## Related Articles

- [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)
- [How to Manage Airbnb-Specific Discounts](/platform-guides/manage-airbnb-specific-discounts/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [How to Import or Connect Listings from an OTA](/getting-started/import-listings-from-ota/)
