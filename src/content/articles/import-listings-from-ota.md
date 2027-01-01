---
title: 'How to Import Airbnb and Connect OTA Channels'
description: 'Start with Airbnb, then connect Booking.com, VRBO, Expedia, Agoda, MakeMyTrip, and Trip.com through SympleHost Channel Manager.'
category: getting-started
section: Connect your listings
sectionOrder: 2
tags:
  - Listings
  - Airbnb
  - Booking.com
  - Import
  - OTA
  - Channel Manager
date: '2026-12-27'
draft: false
---

SympleHost brings your booking channels into one Channel Manager so you can manage inventory mappings, availability, rates, and connection health from one place.

For most hosts, **Airbnb should be the first connection**. Airbnb can import an existing listing as a new SympleHost property. After the property exists, connect Booking.com, VRBO, Expedia, Agoda, MakeMyTrip, Trip.com, and other supported platforms by mapping their rooms and rates to that property.

## Step-by-Step OTA Connection Guides

For these channels, approve **Channex.io** as the connectivity provider in the OTA account, then copy the hotel's or property's identifier into the SympleHost connection flow:

- [Connect Booking.com](/getting-started/connect-booking-com/)
- [Connect Expedia](/getting-started/connect-expedia/)
- [Connect Agoda](/getting-started/connect-agoda/)
- [Connect Trip.com](/getting-started/connect-trip-com/)
- [Connect MakeMyTrip](/getting-started/connect-makemytrip/)

For VRBO, see [How to Connect VRBO to SympleHost](/getting-started/connect-vrbo/) — it uses your VRBO login and a verification code.

After connecting, use [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/) to adjust each channel's prices.

## Choose the Right Starting Point

| Your current setup | Best path |
| --- | --- |
| You already list on Airbnb | Connect Airbnb first and import the listing into SympleHost. |
| The property already exists in SympleHost and Airbnb | Connect Airbnb, then choose **Map** instead of creating a duplicate property. |
| You start with Booking.com | Create the property in SympleHost, approve Channex.io in the Booking.com Extranet, then connect the Hotel ID and map rooms. |
| You run a direct-booking-only business | Add the property manually, then set up pricing, payments, and direct booking. |

## Open Channel Manager

1. Click **Listings** in the sidebar.
2. Open **Channel Manager** above the property list.
3. Review existing channel accounts, the properties and rooms they cover, and their sync status.
4. Click **Connect OTA**.

![Channel Manager showing connected OTA accounts, covered properties and rooms, and sync status](/screenshots/connect-otas/channel-manager-v2.png)

The connection wizard shows each supported platform and the type of information it needs.

![Connect OTA screen showing Airbnb, Booking.com, VRBO, Expedia, Agoda, MakeMyTrip, and Trip.com](/screenshots/connect-otas/choose-ota.png)

| Platform | Connection method | What happens next |
| --- | --- | --- |
| **Airbnb** | One-click sign-in | Import or map Airbnb listings. |
| **Booking.com** | Hotel ID from the Extranet | Request the connection, then map rooms. |
| **VRBO** | Login and verification code | Connect the account, then map listings. |
| **Expedia** | Extranet ID | Connect the property, then map rooms and rates. |
| **Agoda** | Extranet ID | Connect the property, then map rooms and rates. |
| **MakeMyTrip** | API credentials | Authorize the account, then map inventory. |
| **Trip.com** | Extranet ID | Connect the property, then map rooms and rates. |

## Connect Airbnb First

### Step 1: Choose Airbnb

1. Open **Listings → Channel Manager**.
2. Click **Connect OTA**.
3. Select **Airbnb**.

Airbnb is the recommended first connection because SympleHost can use it to create the initial property record rather than making you enter the same listing information again.

### Step 2: Connect or Choose an Airbnb Account

First, turn off **Smart Pricing** in Airbnb. SympleHost sends your prices from now on.

If this is your first Airbnb account, click **Continue with Airbnb** and approve the request in the popup.

If an account is already connected, you can choose:

- Choose **Use this account** when the correct Airbnb account is already present.
- Choose **Connect another account** to sign in to a different Airbnb account.
- Choose **Invite the owner** when you manage the property but do not own the Airbnb account.

![Airbnb connection step showing an existing account, Connect another account, and Invite the owner](/screenshots/connect-otas/airbnb-connect-account.png)

If you connect another account, complete Airbnb's authorization screen in the popup. Sign in with the Airbnb account that owns or manages the listings and approve the requested access.

### Step 3: Choose What to Do With Each Listing

SympleHost fetches the listings available in the connected Airbnb account. This can take up to a minute.

| Choice | Use it when |
| --- | --- |
| **Import** | The Airbnb listing does not exist in SympleHost. A new SympleHost property will be created. |
| **Map** | The same property already exists in SympleHost. Link Airbnb to the existing property instead of creating a duplicate. |
| **Skip** | You do not want to connect this Airbnb listing now. |

![Airbnb listing selection showing Import, Map, Skip, and an already-linked property](/screenshots/connect-otas/airbnb-choose-listings.png)

Listings that are already linked show the property name. You don't need to do anything with them.

Tick the box to confirm that prices and availability will now come from SympleHost. Then click the button at the bottom. It shows what you chose, for example **Import 3**.

### Step 4: Follow the Import Progress

After you continue, SympleHost sets up each selected listing in the background. You can leave the import screen and continue using the platform.

During setup, progress can appear in several places:

| What you see | What it means | What to do |
| --- | --- | --- |
| **Importing X/Y** in the top bar | SympleHost is still creating or linking listings. | Let the import continue. Click the indicator to open the affected properties. |
| **Setting up** on a property | That listing is moving through its setup steps. | Open the property to see its current step and progress. |
| **Setting up X listings** in Channel Manager | One or more listings under that channel connection are still being prepared. | You can continue working elsewhere and return later. |
| **3 listings imported** | Every listing in that import is done. | Review the new properties, then dismiss the message. |
| **Reservations syncing** | Your existing bookings are still arriving. | Wait. You don't need to do anything. |
| **Needs attention** or a red count | One or more listings stopped before setup completed. | Open the indicator or channel connection, select the affected listing, and review the failed step. |

These messages are temporary and only appear while a real import is running or needs attention, so your screen may move directly to the completed connection view.

Do not start the same import again just because setup is still in progress. Larger listings, or properties with several rooms, can take several minutes while SympleHost creates rooms, rate plans, availability, pricing, and channel mappings.

> **Give the first sync time to finish.** SympleHost shows the setup status while it sends availability, rates, reservations, and restrictions between systems. During this initial sync, an OTA calendar may temporarily appear blocked or not yet show the latest availability. This is a protective state while the calendars reconcile, not necessarily a problem with the connection. Owner blocks can also take a little time to reach every connected channel. Wait until the listing changes from **Setting up** to **Live / In sync**, then refresh the OTA calendar and check again before changing mappings or reconnecting the account.

### Draft or Published?

Imported properties start as **drafts**. A property with a nightly rate is published for you, about an hour after its existing bookings are requested. If yours stays a draft, open it and check what is missing in the **Finish setting up** card.

### Step 5: Verify the Airbnb Connection

Return to **Channel Manager** and confirm:

- the Airbnb account shows **Connected**
- the expected property is covered
- the channel is **Live**
- the sync status is **In sync**

If a listing still shows **Setting up**, wait for it to finish before checking the final connection state. If it shows **Needs attention**, open that listing to identify the failed step before reconnecting the entire Airbnb account.

If you manage several owners, you can connect more than one Airbnb account. Keep each listing mapped to the correct SympleHost property.

## Connect Booking.com

Booking.com connects differently from Airbnb. It does not create the SympleHost property through this flow. The property should already exist so Booking.com rooms can be mapped to it.

### Step 1: Choose Channex.io in the Booking.com Extranet

Booking.com allows one connectivity provider at a time.

1. Sign in to the **Booking.com Extranet**.
2. Open the account menu and choose **Connectivity provider**.

![Booking.com Extranet account menu with Connectivity provider highlighted](/screenshots/import-listings-from-ota/booking-extranet-account-menu.png)

3. Disconnect the previous PMS or channel manager if required.
4. Search for **Channex.io**.

![Booking.com Extranet connectivity-provider search showing Channex.io](/screenshots/import-listings-from-ota/booking-extranet-search-channex.png)

5. Select Channex.io and complete the approval steps.

![Booking.com Extranet connection request waiting for Channex.io confirmation](/screenshots/import-listings-from-ota/booking-extranet-provider-confirmation.png)

### Step 2: Request the Connection in SympleHost

1. Open **Listings → Channel Manager**.
2. Click **Connect OTA**.
3. Choose **Booking.com**.
4. Enter the numeric **Hotel ID** from the Booking.com Extranet.
5. Click **Request connection**.

![Booking.com connection screen in SympleHost requesting the Hotel ID from the Extranet](/screenshots/connect-otas/booking-com-connect-account.png)

SympleHost will notify you when the connection is approved.

### Step 3: Map Rooms and Rates

You can map your rooms straight away. Syncing starts after Booking.com approves the connection.

1. For each Booking.com room, choose **Map** and select your property, or choose **Skip**.
2. For each rate, select a season, or choose **Don't sync**. One rate in each mapped room must use your base season.
3. Click **Continue**.

Do not map different room types to the same SympleHost listing unless they genuinely share the same rooms and **Number of units**.

## Connect Other Booking Platforms

For VRBO, Expedia, Agoda, MakeMyTrip, and Trip.com:

1. Create or import the property in SympleHost first.
2. Open **Listings → Channel Manager → Connect OTA**.
3. Choose the platform.
4. Enter the requested login, verification code, Extranet ID, Hotel ID, hotel code, or API credentials.
5. Complete any connectivity-provider approval required in the OTA portal.
6. Map the OTA listing, rooms, and rate plans to the correct SympleHost listing.
7. Start the sync and confirm the connection becomes live.

⚠️ **Important:** MakeMyTrip, Agoda, Tiket.com, and Traveloka only send bookings made after you connect. Once the connection is live, add your earlier upcoming stays from these channels by hand, nearest check-in first. Do it the same day if you can, because those dates can look free until you add them. VRBO often sends earlier bookings, so wait 30 minutes and add only the ones that are missing. See [Add a Stay Booked on Another Channel](/platform-guides/creating-a-reservation-manually/#add-a-stay-booked-on-another-channel) for the steps, including how to avoid asking a guest to pay twice.

The screens vary by platform, but the operating rule is the same: **connect the account, map the correct inventory, then verify sync health**.

## Review Channel Health

Use Channel Manager after setup to check:

- whether the account is connected
- how many properties, rooms, and rate plans it covers
- whether the connection is live
- whether it is in sync
- when it last synced

Return here before troubleshooting rates or availability on the OTA. A disconnected or unhealthy channel cannot reliably receive updates.

## Important Checks After Connecting

1. Open **Listings** and confirm there are no duplicate properties.
2. Check property details, photos, capacity, and address.
3. Review the **Pricing Calendar** and minimum-stay rules.
4. Open **Calendars** and compare availability with the OTA.
5. Confirm that a future availability or rate update reaches the connected channel.
6. Review any channel markup or pricing adjustment before going live.

Importing a property and connecting a channel are related but different actions. Import creates or maps the property. Channel sync keeps supported availability, rates, restrictions, and reservations moving between systems.

## Troubleshooting

### Airbnb shows the property as already linked

Leave it as it is. It is already connected to the property shown. To link it to a different listing, see [How to Replace an Old Airbnb Listing](/getting-started/replace-airbnb-listing-on-a-property/).

### The correct Airbnb account is not listed

Choose **Connect another account**. If the Airbnb account belongs to the property owner, use **Invite the owner** so they can authorize it directly.

### Airbnb listings are still loading

Keep the tab open for up to a minute. If the list does not appear, return to Channel Manager, confirm the Airbnb account is connected, and restart the flow.

### Booking.com will not connect

Confirm that the Hotel ID is correct and that **Channex.io** is approved as the connectivity provider in the Booking.com Extranet. Booking.com cannot use two connectivity providers at the same time.

### A room is connected to the wrong property

Stop before syncing more changes. Open the channel connection, review the room mapping, and match it to the correct SympleHost listing.

### Availability or rates are not updating

Open Channel Manager and check whether the connection is live and in sync. Then review room mapping, rate-plan mapping, property pricing, availability restrictions, and any channel markup.

### I cannot see Connect OTA

Your role may not have permission to manage listings or channel connections. Ask the account owner or administrator to review your role under **Settings → Team Members**.

## Related Articles

- [How to Connect Airbnb, Booking.com and MakeMyTrip, Step by Step](/getting-started/connect-airbnb-booking-com-makemytrip/)
- [I Started My Trial and Connected My Listings. Now What?](/getting-started/started-trial-connected-listings-now-what/)
- [How to Link Property Calendars](/platform-guides/link-property-calendars/)
- [Adding a Listing Manually](/getting-started/adding-a-listing-manually/)
- [Setting Up a Guesthouse or Boutique Hotel with Several Rooms](/platform-guides/set-room-quantity-for-guesthouses-and-boutique-hotels/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [How to Manage Bookings & Your Calendar](/platform-guides/manage-bookings-and-calendar/)
