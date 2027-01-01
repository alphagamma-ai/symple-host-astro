---
title: "How to Connect Airbnb, Booking.com and MakeMyTrip, Step by Step"
description: "New to SympleHost? Connect Airbnb first, then map Booking.com and MakeMyTrip to the same property, so all three share one calendar. With video."
category: getting-started
section: Connect your listings
sectionOrder: 2
tags:
  - Airbnb
  - Booking.com
  - MakeMyTrip
  - Channel Manager
  - Getting started
date: '2026-12-28'
draft: false
---

This guide is for hosts connecting their channels for the first time. You connect Airbnb, then Booking.com, then MakeMyTrip. At the end, all three share one calendar, so a booking on one closes the dates on the others.

Prefer to watch? [Go to the video](#watch-the-video).

💡 **Do you run a guesthouse or small hotel with several rooms?** Follow [Setting Up a Guesthouse or Boutique Hotel with Several Rooms](/platform-guides/set-room-quantity-for-guesthouses-and-boutique-hotels/) instead. The order is different.

## Before You Start

Have these ready:

| Channel | What you need |
| --- | --- |
| **Airbnb** | The login for the Airbnb account that owns or manages the listing |
| **Booking.com** | Your **Hotel ID** |
| **MakeMyTrip** | Your **MakeMyTrip Hotel ID** and **access token** |

**Has your free trial ended?** Go to **Settings → Billing** and choose a plan first. You need an active plan to connect a channel.

Our example is Palm Grove Villa, a three-bedroom villa in Goa.

## Step 1: Connect Airbnb

Airbnb goes first because it can create the property in SympleHost for you.

1. In Airbnb, turn off **Smart Pricing**.
2. In SympleHost, go to **Listings** and click **Channel Manager**.
3. Click **Connect OTA** and choose **Airbnb**. (An OTA is an online travel agency, such as Airbnb or Booking.com.)
4. Click **Continue with Airbnb**, sign in and approve the access.
5. Next to your listing, click **Import**.
6. Tick the box to confirm that Airbnb's prices and dates now come from SympleHost.
7. Click the **Import** button at the bottom.

![The Airbnb listing Palm Grove Villa set to Import, with the confirmation box ticked and the Import 1 button ready](/uploads/connect-airbnb-booking-makemytrip/airbnb-import.png)

⚠️ **Wait for your Airbnb bookings before Step 2.** They can take about 30 minutes to arrive. Don't disconnect while you wait. Check they're on your SympleHost calendar first. Until then, another channel can sell the same nights.

More detail: [Before You Connect Airbnb](/getting-started/before-you-connect-airbnb/)

## Step 2: Check Your Prices

Do this before you add another channel. SympleHost uses your Airbnb price as your base price, and every channel starts from it.

If your Airbnb price includes extra to cover Airbnb's fee:

1. Set your base price to your real price, without the extra. See [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/).
2. Give Airbnb a markup (an extra percentage for that channel only) to cover its fee. In **Channel Manager**, open the **Listing mapping** tab, click your listing, enter the **Markup** and click **Save changes**.

More detail: [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)

## Step 3: Connect Booking.com

Booking.com doesn't create a property. You match it to the one Airbnb just created. This matching is called mapping.

**In your Booking.com Extranet:**

1. Open **Account → Connectivity provider**, search for **Channex.io** and approve it. Channex.io is the service that links SympleHost to Booking.com.
2. Copy your **Hotel ID**. It's the number next to your property name.

**In SympleHost:**

1. In **Channel Manager**, click **Connect OTA** and choose **Booking.com**.
2. Paste your **Hotel ID** and click **Request connection**.
3. Next to your room, click **Map** and pick your property.
4. Next to the rate, choose your standard rate, the one marked **(base)**.
5. Click **Continue**.

![The Booking.com room mapped to Palm Grove Villa, with Standard Rate (base) selected](/uploads/connect-airbnb-booking-makemytrip/booking-map.png)

Now set your Booking.com **Markup** in the **Listing mapping** tab, before your prices go out. Prices and dates start to sync once Booking.com approves the connection. SympleHost tells you when that happens.

More detail: [How to Connect Booking.com to SympleHost](/getting-started/connect-booking-com/)

## Step 4: Connect MakeMyTrip

⚠️ **Check your prices and dates first.** MakeMyTrip bookings arrive already confirmed, and **Request to Book** stops working once you connect.

**In your MakeMyTrip extranet:**

1. Add **Channex** as your connectivity provider.
2. Copy your **MakeMyTrip Hotel ID** and your **access token**.

**In SympleHost:**

1. In **Channel Manager**, click **Connect OTA** and choose **MakeMyTrip**.
2. Paste the **MakeMyTrip Hotel ID** and the **Access token**.
3. Check the **Currency**, then click **Connect**.
4. Next to your room, click **Map** and pick the same property.
5. Choose your standard rate, the one marked **(base)**.
6. Under **Primary occupancy**, choose how many guests your base price covers. Our villa has one price for up to six guests, so we chose **6 guests**.
7. Click **Continue**.

![The MakeMyTrip room mapped to Palm Grove Villa, with 6 guests chosen under Primary occupancy](/uploads/connect-airbnb-booking-makemytrip/makemytrip-map.png)

⚠️ **Did you choose fewer guests than the room sleeps?** The extra guest price you set here also changes your prices for direct bookings and every other channel.

Then set your MakeMyTrip **Markup** in the **Listing mapping** tab straight away. Guests can book as soon as the channel is live.

⚠️ **Add your earlier MakeMyTrip bookings the same day.** MakeMyTrip doesn't send bookings made before you connected, so those nights can be sold twice until you [add them by hand](/platform-guides/creating-a-reservation-manually/#add-a-stay-booked-on-another-channel).

More detail: [How to Connect MakeMyTrip to SympleHost](/getting-started/connect-makemytrip/)

## Check It Works

Open **Channel Manager**. You should see Airbnb, Booking.com and MakeMyTrip, each showing **Live**. Then pick one date and compare the price and availability on all three channels.

Stuck? Email [support@symplehost.ai](mailto:support@symplehost.ai) and tell us which step you're on.

## Watch the Video

All three connections, start to finish.

<video controls preload="metadata" poster="/uploads/connect-airbnb-booking-makemytrip/poster.png" style="width:100%;border-radius:8px;">
  <source src="/videos/connect-airbnb-booking-makemytrip.mp4" type="video/mp4" />
</video>

---

## Related Articles

- [How to Go Live with SympleHost, Step by Step](/getting-started/how-to-go-live/)
- [How to Import Airbnb and Connect OTA Channels](/getting-started/import-listings-from-ota/)
- [I Started My Trial and Connected My Listings. Now What?](/getting-started/started-trial-connected-listings-now-what/)
- [MakeMyTrip Shows the Wrong Max Guests?](/getting-started/change-makemytrip-max-occupancy/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
