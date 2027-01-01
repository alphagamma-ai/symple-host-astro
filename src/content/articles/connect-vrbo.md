---
title: How to Connect VRBO to SympleHost
description: Sign in with your VRBO username and password, verify with the code sent to your device, pick the listings to link, activate inactive listings on VRBO, and use an iCal link to avoid double bookings while you connect.
category: getting-started
section: Connect your listings
sectionOrder: 7
tags:
  - VRBO
  - OTA
  - Channel Manager
  - iCal
date: '2026-12-27'
draft: false
---

Connect your VRBO account to SympleHost from **Channel Manager**. You sign in with your VRBO username and password, verify with the code sent to your device, then pick which listings to link.

## Before You Start

Have the following ready:

- Your **VRBO username and password**.
- Access to the device where VRBO sends your verification code.
- The matching properties in SympleHost.

On the connect screen, channels that import bring your listings in as new properties; the others connect their rooms and rates to properties you already have. VRBO is shown as **Connects rooms & rates**, so set up the property in SympleHost first — for example, [import it from Airbnb](/getting-started/import-listings-from-ota/).

## Step 1: Choose VRBO

1. Go to **Listings** in the left menu and open **Channel Manager**.
2. Click **Connect OTA**.
3. On **Choose a channel to connect**, find **VRBO** under **Vacation rentals** ("Each listing is its own property — villas, apartments, homes.").
4. Click **VRBO**. Its tile shows **Connects rooms & rates** and **Login + verification code**.

![Choose a channel to connect screen with VRBO under Vacation rentals, tagged Connects rooms & rates and Login + verification code](/screenshots/connect-vrbo/01-choose-channel.png)

## Step 2: Sign In to Your VRBO Account

On **Connect your VRBO account**:

1. Enter your VRBO **Username**.
2. Enter your VRBO **Password**.
3. Under **Minimum stay applies to**, choose **Arrival date only** (selected by default) or **Every night of the stay**. VRBO needs this before your rates can go live. Most hosts use arrival date only.
4. Click **Sign in**.

![Connect your VRBO account screen with Username and Password fields, Minimum stay applies to options, and Back and Sign in buttons](/screenshots/connect-vrbo/02-connect-account.png)

### What the Minimum Stay Options Mean

- **Arrival date only** — the minimum stay is checked against the arrival date.
- **Every night of the stay** — the minimum stay applies to every night of the stay.

## Step 3: Enter Your Verification Code

Signing in can take up to a minute. Keep the page open and don't start again.

1. If you are asked where to send the code, choose one and click **Send code**. If VRBO has already sent a code, you won't see this choice.
2. Enter the code and click **Verify code**.

## Step 4: Choose Listings

On **Choose listings**, every listing starts on **Skip**.

1. Next to each listing you want to link, choose **Map** and select your SympleHost property.
2. Tick the box to confirm that prices and availability will now come from SympleHost.
3. Click the **Map** button. It shows how many listings you chose, for example **Map 2**.

SympleHost then sets up each linked listing. If setup stops at going live on VRBO, retry it. If it fails again, check the listing's status on VRBO (see below) and try once more.

## After You Connect: Check Your Earlier VRBO Bookings

Finish Steps 1 to 4 first. You don't need to do this to complete the connection.

VRBO often sends the bookings you got **before** you connected, but not always, so check them the same day:

1. Wait 30 minutes after your listings go live.
2. Compare your upcoming stays on VRBO with your SympleHost calendar.
3. Add only the missing ones as manual reservations, nearest check-in first.

Don't add them before the 30 minutes are up, or you can end up with the same stay twice. Until a missing stay is added, its dates can look free on your channels. See [Creating a Reservation Manually](/platform-guides/creating-a-reservation-manually/#add-a-stay-booked-on-another-channel), including how to avoid emailing a payment request to a guest who already paid VRBO.

Stays you add this way show as direct bookings. If the guest changes or cancels on VRBO, check the stay in SympleHost and update it yourself.

## If Your Listings Show as Inactive

VRBO keeps its own active/inactive status for each listing. While a listing is **inactive** on VRBO's side, the prices and availability you set in SympleHost may not reach it. This status lives in your VRBO account, so you change it on VRBO, not in SympleHost.

To fix it, sign in to the VRBO account you connected to SympleHost and check the listing's connection or activation settings. If you can't activate it there, ask VRBO support to activate the listing for your channel manager.

If a listing still shows as inactive after that, contact SympleHost support and tell us which listings are affected, so we can check the connection with you.

## Avoid Double Bookings While You Connect: iCal Fallback

Until your VRBO listings are connected and active, VRBO doesn't know about bookings you get on other channels. To stop VRBO taking bookings for nights that are already booked, add your SympleHost calendar to VRBO as an iCal link.

### Step 1: Copy the listing's iCal link from SympleHost

1. Go to **Listings** and open the property.
2. Click the **Calendar sync** tab.
3. In the **iCal export** row, click **Generate** if it shows **Off**.
4. Click **Copy** next to the link.

The link covers the listing's booked and blocked dates from every channel. Each one shows as a plain "Busy" day, with no guest names or booking details. For screenshots of these steps, see [How to Get a Listing's iCal Link](/platform-guides/get-ical-link-add-to-google-calendar/).

### Step 2: Add the link in VRBO

In your VRBO account, open the matching listing's calendar settings and import a calendar from a link. Paste the link you copied. VRBO then blocks the nights that are booked or blocked in SympleHost.

Repeat both steps for each VRBO listing. Each SympleHost property has its own link.

💡 **Good to know:** VRBO refreshes imported calendars on its own schedule, so new bookings can take a while to show up there. An iCal link reduces the risk of double bookings but can't remove it completely.

### When the connection is live

Once your VRBO listings are active and connected, SympleHost sends your availability to VRBO directly. You can then remove the SympleHost iCal link from VRBO, so the same dates aren't blocked twice.

## Related Articles

- [How to Import Airbnb and Connect OTA Channels](/getting-started/import-listings-from-ota/)
- [How to Connect Booking.com to SympleHost](/getting-started/connect-booking-com/)
- [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)
- [How to Check a Listing's Settings for Each OTA](/platform-guides/check-listing-settings-per-ota/)
