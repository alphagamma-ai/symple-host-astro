---
title: How to Connect Booking.com to SympleHost
description: Add Channex.io as your Booking.com connectivity provider, enter your Hotel ID, and map your property in SympleHost.
category: getting-started
section: Connect your listings
sectionOrder: 3
tags:
  - Booking.com
  - OTA
  - Channel Manager
date: '2026-12-27'
draft: false
---

Connect an existing Booking.com property to SympleHost by approving **Channex.io** as its connectivity provider, copying its **Hotel ID**, and completing the connection and mapping flow in **Channel Manager**.

## Before You Start

Have the following ready:

- Access to the property in **Booking.com Extranet**, with permission to manage its connectivity provider.
- The matching property in SympleHost, with its Number of units and pricing set up.
- The Booking.com rooms and rate plans you want to connect.

If the property does not exist in SympleHost yet, [add it manually](/getting-started/adding-a-listing-manually/) or [import it from Airbnb](/getting-started/import-listings-from-ota/). For a guesthouse or boutique hotel that is one standalone property with several rooms, set the Number of units when you create the listing — the calendar handles that inventory. See [Setting Up a Guesthouse or Boutique Hotel with Several Rooms](/platform-guides/set-room-quantity-for-guesthouses-and-boutique-hotels/).

## Step 1: Add Channex.io as Your Connectivity Provider

1. Sign in to the **Booking.com Extranet** and open the correct property.
2. Open **Account → Connectivity provider**.

![Booking.com Extranet Account menu with Connectivity provider highlighted](/screenshots/import-listings-from-ota/booking-extranet-account-menu.png)

3. If another provider is connected, complete the provider-change steps first.
4. Click **Search**, enter **Channex.io**, and select it from the results.

![Booking.com provider search showing Channex.io](/screenshots/import-listings-from-ota/booking-extranet-search-channex.png)

5. Click **Next**, review the XML Service Agreement, and accept it if you agree to its terms.
6. Complete the request. If Booking.com shows that provider confirmation is pending, continue with the SympleHost steps below. You can map your rooms while you wait.

![Booking.com connection request awaiting provider confirmation](/screenshots/import-listings-from-ota/booking-extranet-provider-confirmation.png)

Setup reference: [Channex's Booking.com guide](https://help.channex.io/en/articles/8227329-booking-com).

## Step 2: Copy Your Hotel ID

Copy the numeric property code beside the property name at the top of the Booking.com Extranet. This is the **Hotel ID** you enter in SympleHost. Check that it belongs to the property you intend to connect.

Use the identifier issued by **Booking.com** for this property. A SympleHost listing ID, room ID, or reservation number will not identify the OTA property for this connection.

## Step 3: Connect the Property in SympleHost

1. Open **Listings → Channel Manager**.
2. Click **Connect OTA** and choose **Booking.com**.
3. On **Connect account**, paste the value you copied into **Hotel ID**.
4. Click **Request connection**.

![SympleHost Booking.com Connect account screen showing the Hotel ID field and Request connection button](/screenshots/connect-otas/booking-com-request-connection.png)

You go straight to **Map rooms**, so you can map your rooms now. Prices and availability start syncing once Booking.com approves the connection. SympleHost tells you when that happens.

## Step 4: Map Rooms and Rate Plans

SympleHost shows the rooms and rates it found on Booking.com.

1. For each room you want to sell, choose **Map** and select your property.
2. Choose **Skip** for any room you don't want to manage in SympleHost.
3. For each rate, select a season, or choose **Don't sync**. One rate in each mapped room must use your base season.
4. Check the room names and the number of guests, then click **Continue**.

If the flow shows occupancy-based rates, review each occupancy and the primary selection used for restrictions. Avoid mapping different room types to the same SympleHost listing unless they genuinely share the same rooms and **Number of units**.

## Step 5: Complete Sync and Check the Connection

1. Complete the remaining sync setup for the mapped inventory.
2. Return to **Channel Manager** and open the Booking.com connection.
3. Check its status and resolve any sync errors.
4. Compare availability and rates for a sample date and room in SympleHost and Booking.com, using the same guest count and rate plan.

An approved connection still needs correct mappings and a successful sync. Check all three before relying on the channel's availability and prices.

## Set a Markup for Booking.com

To set or change a markup for Booking.com, follow [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/). It has the current steps, screenshots, and example calculations.

A markup applies to one listing on one channel. Review each mapped room or listing separately.

## Troubleshooting

### The Connection Is Pending or Cannot Be Approved

If the status says **Waiting for OTA approval**, first check that your property is live on Booking.com.

Confirm that Channex.io is approved for the correct property in Booking.com Extranet. Recheck the **Hotel ID** and make sure any previous provider change is complete.

### No Rooms or Rate Plans Appear

Confirm that the identifier belongs to the intended property and that its rooms and rate plans exist in Booking.com. Check provider approval, then retry loading the connection.

### I Cannot Find the Matching SympleHost Listing

Check that the property has been created in SympleHost with the correct Number of units. Finish its pricing setup before returning to the mapping step.

### Prices or Availability Do Not Match

Check room and rate-plan mappings, the applicable calendar pricing, channel markup, and sync status. Compare the same dates and guest count, accounting for channel promotions, fees, and taxes.

## Related Articles

- [How to Go Live with SympleHost, Step by Step](/getting-started/how-to-go-live/)
- [How to Connect Airbnb, Booking.com and MakeMyTrip, Step by Step](/getting-started/connect-airbnb-booking-com-makemytrip/)
- [How to Import Airbnb and Connect OTA Channels](/getting-started/import-listings-from-ota/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)
