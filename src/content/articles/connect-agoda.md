---
title: How to Connect Agoda to SympleHost
description: Add Channex.io as your Agoda connectivity provider, enter your Property ID, and map your property in SympleHost.
category: getting-started
section: Connect your listings
sectionOrder: 6
tags:
  - Agoda
  - OTA
  - Channel Manager
date: '2026-12-27'
draft: false
---

Connect an existing Agoda property to SympleHost by approving **Channex.io** as its connectivity provider, copying its **Property ID**, and completing the connection and mapping flow in **Channel Manager**.

## Before You Start

Have the following ready:

- Access to the property in **Agoda YCS**, with permission to manage its connectivity provider.
- The matching property in SympleHost, with its Number of units and pricing set up.
- The Agoda rooms and rate plans you want to connect.
- A list of your upcoming Agoda stays. Agoda doesn't send bookings made before you connect, so you add these yourself once the connection is live. See [After You Connect](#after-you-connect-add-your-earlier-agoda-bookings).

If the property does not exist in SympleHost yet, [add it manually](/getting-started/adding-a-listing-manually/) or [import it from Airbnb](/getting-started/import-listings-from-ota/). For a guesthouse or boutique hotel that is one standalone property with several rooms, set the Number of units when you create the listing — the calendar handles that inventory. See [Setting Up a Guesthouse or Boutique Hotel with Several Rooms](/platform-guides/set-room-quantity-for-guesthouses-and-boutique-hotels/).

## Step 1: Add Channex.io as Your Connectivity Provider

Sign in to **Agoda Partner Portal (formerly YCS)** and select your property. The menu depends on the property type.

### If Agoda Lists Your Property as a Hotel or Multi-Room Home

1. Open **Property → Property settings**. Older YCS screens use **Settings → Property Settings**.
2. Open **Optional Settings**.
3. Enable **Channel manager mode**.
4. Choose **Channex** in the provider dropdown and click **Save**.

![Older Agoda YCS screen highlighting Property Settings, Optional settings, Enable channel manager mode, the provider dropdown, and Save](/screenshots/connect-otas/agoda-channel-manager-settings.png)

This reference screenshot shows the older YCS layout and an example provider. Select **Channex**, not the provider shown in the image. Screenshot: [Channex's Agoda guide](https://help.channex.io/en/articles/13780884-agoda).

### If Agoda Lists Your Property as a Single-Unit Home

1. Open **Rates and availability → Connectivity settings**.
2. Select **Channel manager**.
3. Choose **Channex** and click **Save**.

Menu paths: [Agoda's official channel-manager instructions](https://www.partnerhub.agoda.com/how-do-i-manage-my-channel-manager-connection/). If Channex is unavailable, ask Agoda support through the portal to help connect your property.

## Step 2: Copy Your Property ID

Copy the **Property ID** displayed beside your property name at the top of Agoda Partner Portal or on **Listings**. Older YCS views may also display it in the property dropdown or URL. Copy the ID itself, not the full URL. See [Agoda’s ID-finding instructions](https://www.partnerhub.agoda.com/how-do-i-manage-my-channel-manager-connection/).

Use the identifier issued by **Agoda** for this property. A SympleHost listing ID, room ID, or reservation number will not identify the OTA property for this connection.

## Step 3: Connect the Property in SympleHost

1. Open **Listings → Channel Manager**.
2. Click **Connect OTA** and choose **Agoda**.
3. On **Connect account**, paste the value you copied into **Property ID**.
4. Click **Request connection**.

![SympleHost Agoda Connect account screen showing the Property ID field and Request connection button](/screenshots/connect-otas/agoda-request-connection.png)

You go straight to **Map rooms** (Step 4). You can map now, before Agoda approves the connection. Prices and availability start syncing once Agoda approves it.

To map later, open **Channel Manager**, click **Edit** on the Agoda connection, choose **Not mapped**, then click **Map room** next to each room.

## Step 4: Map Rooms and Rate Plans

SympleHost shows the rooms and rates it found on Agoda.

1. For each room you want to sell, choose **Map** and select your property.
2. Choose **Skip** for any room you don't want to manage in SympleHost.
3. For each rate, select a season, or choose **Don't sync**. One rate in each mapped room must use your base season.
4. Check the room names and the number of guests, then click **Continue**.

If the flow shows occupancy-based rates, review each occupancy and the primary selection used for restrictions. Avoid mapping different room types to the same SympleHost listing unless they genuinely share the same rooms and **Number of units**.

## Step 5: Complete Sync and Check the Connection

1. Complete the remaining sync setup for the mapped inventory.
2. Return to **Channel Manager** and open the Agoda connection.
3. Check its status and resolve any sync errors.
4. Compare availability and rates for a sample date and room in SympleHost and Agoda, using the same guest count and rate plan.

An approved connection still needs correct mappings and a successful sync. Check all three before relying on the channel's availability and prices.

## After You Connect: Add Your Earlier Agoda Bookings

Finish Steps 1 to 5 first. You don't need to do this to complete the connection.

Agoda only sends SympleHost bookings made **after** you connect. Stays booked before that won't appear on your SympleHost calendar, and those dates can look free on your channels until you add them. Do this as soon as the connection is live and in sync, ideally the same day.

1. In Agoda Partner Portal, list every upcoming stay, including guests who are staying now.
2. Start with the nearest check-in. In SympleHost, click **Calendars** and open the **Properties** tab.
3. Click the check-in date on the matching listing and choose **New reservation**.
4. Enter the check-out date and guest details. Use the guest's phone number with country code and leave the email blank (see the warning below). Put the Agoda booking number in the notes so you can match the two later.
5. Save, then repeat for the next stay.

For every field, see [Creating a Reservation Manually](/platform-guides/creating-a-reservation-manually/).

⚠️ **Don't ask the guest to pay twice:** If you save a guest email with money still owing, SympleHost emails the guest about 15 minutes later asking for payment. For a guest who already paid Agoda, leave the email blank. If you need the email on file, choose **Record money received** and enter the full amount before you save.

⚠️ **Important:** When you finish, compare the two calendars. A booking made while you were setting up may also need adding by hand.

Good to know about stays you add this way:

- They show as direct bookings in SympleHost, not as Agoda bookings.
- If the guest changes or cancels on Agoda, check the stay in SympleHost and update it yourself.
- If the guest's email is on file, **Confirm Reservation** sends them a confirmation email from SympleHost.

## Set a Markup for Agoda

To set or change a markup for Agoda, follow [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/). It has the current steps, screenshots, and example calculations.

A markup applies to one listing on one channel. Review each mapped room or listing separately.

## Troubleshooting

### The Connection Is Pending or Cannot Be Approved

If the status says **Waiting for OTA approval**, first check that your property is live on Agoda.

Confirm that Channex.io is approved for the correct property in Agoda YCS. Recheck the **Property ID** and make sure any previous provider change is complete.

### No Rooms or Rate Plans Appear

Confirm that the identifier belongs to the intended property and that its rooms and rate plans exist in Agoda. Check provider approval, then retry loading the connection.

### Bookings Made Before I Connected Are Missing

This is expected: Agoda doesn't send them. Disconnecting and reconnecting won't bring them in. Add each one by hand, nearest check-in first, as shown in [After You Connect](#after-you-connect-add-your-earlier-agoda-bookings).

### I Cannot Find the Matching SympleHost Listing

Check that the property has been created in SympleHost with the correct Number of units. Finish its pricing setup before returning to the mapping step.

### Prices or Availability Do Not Match

Check room and rate-plan mappings, the applicable calendar pricing, channel markup, and sync status. Compare the same dates and guest count, accounting for channel promotions, fees, and taxes.

## Related Articles

- [Creating a Reservation Manually](/platform-guides/creating-a-reservation-manually/)
- [How to Import Airbnb and Connect OTA Channels](/getting-started/import-listings-from-ota/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)
