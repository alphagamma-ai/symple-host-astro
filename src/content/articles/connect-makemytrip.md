---
title: How to Connect MakeMyTrip to SympleHost
description: Add Channex as your MakeMyTrip connectivity provider, enter your MakeMyTrip Hotel ID and access token, and map rooms in SympleHost.
category: getting-started
section: Connect your listings
sectionOrder: 7
tags:
  - MakeMyTrip
  - OTA
  - Channel Manager
date: '2026-12-27'
draft: false
---

Connect an existing MakeMyTrip property to SympleHost by adding **Channex** as its connectivity provider, copying its **MakeMyTrip Hotel ID**, and completing the connection and room-mapping flow in **Channel Manager**.

Channex.io is the connectivity provider used by SympleHost. Complete the provider step in MakeMyTrip, then return to **SympleHost** to connect the account and map rooms.

## Before You Start

Have the following ready:

- Access to your property in your **MakeMyTrip extranet**.
- Your **MakeMyTrip Hotel ID**.
- The **access token** for your MMT Connect / Extranet API credentials.
- The matching property in SympleHost.
- A list of your upcoming MakeMyTrip stays. MakeMyTrip doesn't send bookings made before you connect, so you add these yourself once the connection is live. See [After You Connect](#after-you-connect-add-your-earlier-makemytrip-bookings).

In Channel Manager, MakeMyTrip is listed under **Hotels** — one property with room types. Channels that import bring your listings in as new properties; the others, including MakeMyTrip, connect their rooms and rates to properties you already have in SympleHost.

If the property does not exist in SympleHost yet, [add it manually](/getting-started/adding-a-listing-manually/) or [import it from Airbnb](/getting-started/import-listings-from-ota/). For a guesthouse or boutique hotel that is one standalone property with several rooms, see [Setting Up a Guesthouse or Boutique Hotel with Several Rooms](/platform-guides/set-room-quantity-for-guesthouses-and-boutique-hotels/).

## Step 1: Add Channex as the Connectivity Provider in MakeMyTrip

In your MakeMyTrip extranet, add **Channex** (it may appear as **channex.io**) as the connectivity provider for your property.

## Step 2: Copy Your MakeMyTrip Hotel ID

In your MakeMyTrip extranet, copy the **MakeMyTrip Hotel ID** for the property you want to connect. The field in SympleHost shows an example such as `200912345678`.

Use the identifier issued by **MakeMyTrip** for this property. A SympleHost listing ID, room ID, or reservation number will not identify the OTA property for this connection.

## Step 3: Choose MakeMyTrip in SympleHost

1. Click **Listings** in the left menu.
2. Click **Channel Manager**.
3. Click **Connect OTA**.
4. On **Choose a channel to connect**, find the **Hotels** group and select **MakeMyTrip**. Its tile shows **Connects rooms & rates** and **API credentials**.

![SympleHost Choose a channel to connect screen, with a pink arrow pointing to Listings in the left menu and another pink arrow pointing to the MakeMyTrip tile in the Hotels group](/screenshots/connect-makemytrip/01-choose-channel.png)

## Step 4: Connect Your MakeMyTrip Account

On **Connect your MakeMyTrip account**, enter your MMT Connect / Extranet API credentials:

1. **MakeMyTrip Hotel ID** — paste the Hotel ID you copied in Step 2.
2. **Access token** — paste the access token for your MMT Connect / Extranet API credentials. You get it from MMT Connect, or from **API credentials** in your MakeMyTrip extranet.
3. **Currency** — enter the 3-letter currency code used for this connection's rates. It defaults to **INR**.
4. Click **Connect**.

![SympleHost Connect your MakeMyTrip account screen showing the MakeMyTrip Hotel ID, Access token, and Currency fields with Back and Connect buttons](/screenshots/connect-makemytrip/02-connect-account.png)

⚠️ **Request to Book stops applying.** MakeMyTrip bookings arrive already confirmed. Guests book straight away at the prices and dates SympleHost sends, so check both before you connect.

## Step 5: Map Rooms

After you click **Connect**, you go to **Map rooms**.

1. For each room, choose **Map** and select your property. Choose **Skip** for rooms you don't want to manage here.
2. Select a season for each rate. One rate in each mapped room must use your base season.
3. Choose the **Primary occupancy**. This is how many guests your base price covers. If you pick fewer guests than the room sleeps, you can set a price for each additional guest.
4. Click **Continue**.

⚠️ **Important:** The extra guest price you set here also changes the property's price settings, for direct bookings and for every channel.

## After You Connect: Add Your Earlier MakeMyTrip Bookings

MakeMyTrip only sends SympleHost bookings made **after** you connect. This includes bookings from Goibibo. Disconnecting and reconnecting won't bring in older ones.

As soon as the connection is live, ideally the same day, add each upcoming stay as a manual reservation, nearest check-in first. Until you add them, those dates can look free and be sold twice. See [Add a Stay Booked on Another Channel](/platform-guides/creating-a-reservation-manually/#add-a-stay-booked-on-another-channel), including how to avoid asking a guest to pay twice.

Stays you add this way show as direct bookings. If the guest changes or cancels on MakeMyTrip, update the stay in SympleHost yourself.

## Related Articles

- [How to Go Live with SympleHost, Step by Step](/getting-started/how-to-go-live/)
- [How to Connect Airbnb, Booking.com and MakeMyTrip, Step by Step](/getting-started/connect-airbnb-booking-com-makemytrip/)
- [How to Import Airbnb and Connect OTA Channels](/getting-started/import-listings-from-ota/)
- [How to Connect Booking.com to SympleHost](/getting-started/connect-booking-com/)
- [How to Connect Trip.com to SympleHost](/getting-started/connect-trip-com/)
- [Setting Up a Guesthouse or Boutique Hotel with Several Rooms](/platform-guides/set-room-quantity-for-guesthouses-and-boutique-hotels/)
- [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)
