---
title: "How to Go Live with SympleHost, Step by Step"
description: "The seven steps to go live: Airbnb, other channels, WhatsApp, direct bookings, payments, AI Co-Host and a final test. Includes rooms with breakfast rates."
category: getting-started
section: Start here
sectionOrder: 3
tags:
  - Getting started
  - Go live
  - Channel Manager
  - Rate mapping
  - Checklist
date: '2026-12-29'
draft: false
---

This guide takes you from a new account to taking real bookings. Follow the steps in order, and skip any you don't need.

Prefer to watch? [Go to the video](#watch-the-video).

| Step | What you do |
| --- | --- |
| [1. Airbnb](#step-1-connect-airbnb) | Bring in your listing and its bookings |
| [2. Other channels](#step-2-connect-your-other-channels) | Connect Booking.com, MakeMyTrip, Agoda and others |
| [3. WhatsApp](#step-3-connect-whatsapp) | Get guest messages in one inbox |
| [4. Direct bookings](#step-4-turn-on-direct-bookings) | Share your own booking page |
| [5. Payments](#step-5-connect-payments) | Get paid into your own account |
| [6. AI Co-Host](#step-6-set-up-ai-co-host) | Get help answering guests |
| [7. Final test](#step-7-test-before-you-share) | Check it all works |

**Why this order?** Channels come first, so your calendar is right before you take bookings anywhere else.

💡 **Do you run a guesthouse or hotel with several rooms?** Read [Setting Up a Guesthouse or Boutique Hotel with Several Rooms](/platform-guides/set-room-quantity-for-guesthouses-and-boutique-hotels/) first. You connect your channels in a different order.

## Before You Start

Get these ready:

- [ ] **Your upcoming bookings list.** See [what to put in it](#your-upcoming-bookings-list). Have it ready before the day you connect.
- [ ] The logins for your booking channels.
- [ ] Your **MakeMyTrip access token**, if you use MakeMyTrip. You have to ask their team for it, so do this first.
- [ ] A list of the rates you sell for each room, such as room only, with breakfast or non-refundable.
- [ ] Your weekend and seasonal prices.
- [ ] Screenshots of your calendar for the next three months, to compare later.
- [ ] The phone number you want to use for WhatsApp.
- [ ] A Razorpay account, if you're in India. Approval can take a few days.

### Your Upcoming Bookings List

Some booking sites don't send the bookings you already have. Until you add them, those nights look free and can be sold twice.

**Always list your upcoming bookings from:**

- MakeMyTrip or Goibibo, Agoda, Traveloka and Tiket.com
- VRBO and Trip.com, to check that nothing is missing
- Any site you can't connect to SympleHost, such as Cleartrip
- Direct bookings: phone, WhatsApp, walk-in or your own website

**For each booking, note:** the booking number, property or room, guest name, contact, check-in and check-out dates, amount, and what's already paid.

Include every future stay, not only the next month. If you use another system today, export the list before you leave it.

You add direct bookings, and bookings from sites you can't connect, in Step 1. The others come in Step 2.

## Step 1: Connect Airbnb

1. In Airbnb, turn off **Smart Pricing**.
2. In SympleHost, go to **Listings**, click **Channel Manager**, then **Connect OTA**. (An OTA is an online travel agency, such as Airbnb or Booking.com.)
3. Choose **Airbnb** and sign in with the account that owns the listing.
4. Click **Import**. Your photos, details and calendar come in.

⚠️ **Wait for your bookings before Step 2.** They can take about 30 minutes to arrive. Until they're on your calendar, another channel can sell the same nights.

**Add these bookings now**, before you connect another channel. They don't come in by themselves, and another channel can sell the same nights.

- **Phone, WhatsApp, walk-in and website bookings:** [add a direct booking](/platform-guides/adding-direct-bookings/).
- **Sites you can't connect, such as Cleartrip:** [add a stay booked on another channel](/platform-guides/creating-a-reservation-manually/#add-a-stay-booked-on-another-channel). That guide shows how to avoid asking a guest to pay twice.

Then check your prices and your **Instant Book** setting.

More detail: [Before You Connect Airbnb](/getting-started/before-you-connect-airbnb/)

## Step 2: Connect Your Other Channels

### What each channel needs

You start in the channel's own website, called the extranet. There you choose **Channex** as your connectivity provider. Channex is the service that links SympleHost to your channels.

| Channel | What to bring to SympleHost |
| --- | --- |
| [Booking.com](/getting-started/connect-booking-com/) | Hotel ID |
| [Agoda](/getting-started/connect-agoda/) | Property ID |
| [Trip.com](/getting-started/connect-trip-com/) | Hotel code |
| [Expedia](/getting-started/connect-expedia/) | Hotel ID |
| [MakeMyTrip](/getting-started/connect-makemytrip/) | Hotel ID **and access token** |
| [VRBO](/getting-started/connect-vrbo/) | Your VRBO login. No extranet step |

**For the MakeMyTrip token**, message their team from your extranet. Ask them to connect Channex and send you your access token.

### Create your rates in SympleHost first

One room often has more than one rate on a channel. Each rate you want SympleHost to update needs its own match in SympleHost, so create them before you connect.

Our example is Palm Grove Villa, which has three rates:

| Rate on the channel | What to use in SympleHost | Price per night |
| --- | --- | --- |
| Room only | Your base rate | ₹12,000 |
| With breakfast | An offering that adds ₹1,500 | ₹13,500 |
| Non-refundable | An offering that takes off 10% | ₹10,800 |

1. Open your listing and go to **Price Settings**.
2. Set your base rate and save it. This is your normal price.
3. Under **Offerings**, click **Add Offering**.
4. Name it, such as **With breakfast**, and enter how much to add or take off.
5. Click **Save**. Repeat for each extra rate.

![Example of the Offerings section with two offerings, With breakfast at 13,500 INR and Non-refundable at 10,800 INR](/uploads/how-to-go-live/offerings.png)

*Example screen.*

When you change your base rate, your offerings change with it.

⚠️ **Use Add Offering, not Add Rate Plan.** Rate plans are for dates, such as weekends and high season. They don't appear when you match your rates.

💡 **Do you charge for breakfast per person?** An offering adds one amount per night for the whole room. Choose an amount that covers the guests you normally host.

### Match your rooms and rates

This is called mapping. It tells SympleHost which room and which price go where.

1. In **Channel Manager**, click **Connect OTA**, choose the channel and enter your details.
2. Next to each room, click **Map** and pick the matching property. Choose **Skip** for a room you don't want to manage here.
3. Match each rate:
   - **Room only** goes to your base rate, marked **(base)**.
   - **With breakfast** goes to your breakfast offering, marked **(offering)**.
   - **Non-refundable** goes to your non-refundable offering.
4. If you see **Primary occupancy**, as with MakeMyTrip, choose how many guests your price covers.
5. Click **Continue**.

![Example of the Map rooms and rates screen, with three Booking.com rates matched to the base rate and two offerings](/uploads/how-to-go-live/match-rates.png)

*Example screen.*

⚠️ **Did you choose fewer guests than the room sleeps?** The extra guest price you set here also changes your prices for direct bookings and every other channel.

Three rules to remember:

- **Every room needs one base rate.** You can't continue without it.
- **Use each SympleHost rate once per room.** If a channel has two breakfast rates, create two offerings.
- **Don't sync** means SympleHost won't update that rate. You manage it in the extranet yourself.

**Do you have several room types?** Each room type is its own listing in SympleHost, with its own base rate and offerings. Repeat these steps for each one.

### Set your markup, then compare

1. In **Channel Manager**, open the **Listing mapping** tab, click your listing and enter the **Markup** for that channel. Do this straight away, before your prices go out. See [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/).
2. Compare SympleHost with each channel on a weekday, a weekend and a holiday. If a special price is missing, add it in SympleHost.

**MakeMyTrip** bookings arrive already confirmed.

### Add the bookings that don't come in by themselves

| Booking site | Sends existing bookings? | What to do |
| --- | --- | --- |
| MakeMyTrip / Goibibo | ❌ No | Add by hand |
| Agoda | ❌ No | Add by hand |
| Traveloka | ❌ No | Add by hand |
| Tiket.com | ❌ No | Add by hand |
| VRBO | ⚠️ Often, not always | Wait 30 minutes, then add only what's missing |
| Trip.com | ✅ Yes, but some can be missing | Wait 30 minutes, then compare with your list |
| Airbnb | ✅ Yes | Quick check |
| Booking.com | ✅ Yes | Quick check |
| Expedia | ✅ Yes | Quick check |

"Existing bookings" are the ones made before you connected. New bookings from a connected site come in by themselves.

**Sites you can't connect**, such as Cleartrip, send nothing. You added your existing bookings in Step 1. [Add each new one](/platform-guides/creating-a-reservation-manually/#add-a-stay-booked-on-another-channel) the day it arrives.

1. Take your list of MakeMyTrip, Agoda, Tiket.com and Traveloka bookings. For VRBO and Trip.com, wait 30 minutes after they go live, then keep only the bookings that aren't on your calendar.
2. [Add each booking to your calendar](/platform-guides/creating-a-reservation-manually/#add-a-stay-booked-on-another-channel), nearest check-in first. Do it the same day you connect. That guide also shows how to avoid asking a guest to pay twice.
3. Count them. The number on your calendar should match your list.
4. Check the other channels too. If one is still **waiting for approval**, its bookings haven't come in yet, so wait. Don't add those by hand, or you can end up with the same stay twice.

⚠️ **Don't skip this.** Until a booking is on your calendar, those nights look free and can be sold twice.

## Step 3: Connect WhatsApp

Go to **Settings → Integrations** and connect **WhatsApp Business**. You sign in with Facebook, so keep that login ready. Your WhatsApp and booking channel messages then arrive in one inbox.

More detail: [Connect WhatsApp, Instagram, Facebook and More](/platform-guides/connecting-messaging-integrations/)

## Step 4: Turn On Direct Bookings

Every property already has its own booking page. Open **Checkout Pages**, turn on direct booking and copy the link.

- **No website yet?** Build one in **Websites**.
- **Already have one?** Keep it, and link its **Book now** buttons to your checkout pages.

More detail: [Set Up Checkout Pages and Direct Booking Links](/platform-guides/set-up-checkout-pages-and-direct-booking-links/)

## Step 5: Connect Payments

Go to **Settings → Payment Methods** and connect your payment provider. The options depend on your country. Guest payments go to your own account with that provider.

Guides: [Razorpay](/getting-started/connect-razorpay/) · [Stripe](/getting-started/set-up-payments-stripe/) · [Xendit](/getting-started/connect-xendit/) · [DOKU](/getting-started/connect-doku/)

## Step 6: Set Up AI Co-Host

1. Teach it about your property: check-in, Wi-Fi, parking and house rules.
2. Ask it questions, the way a guest would.
3. Start with **Suggestion**. It writes the reply, and you decide what to send.
4. When you're happy with the answers, turn it **On**.

Then set up your booking confirmation and check-in messages, and invite your team.

More detail: [Set Up Your AI Co-Host](/platform-guides/organise-ai-co-host-knowledge/) · [Scheduled Messages](/platform-guides/set-up-automated-messages/) · [Add Team Members](/getting-started/add-team-members-and-roles/)

## Step 7: Test Before You Share

- [ ] Add a test booking to your calendar. Check that the dates close on every channel.
- [ ] Cancel it. Check that the dates open again.
- [ ] Send yourself a WhatsApp message from another phone, and reply from SympleHost.
- [ ] Make one small direct booking, all the way to payment.

All working? You're live. Stuck? Email [support@symplehost.ai](mailto:support@symplehost.ai) and tell us which step you're on.

## Watch the Video

All seven steps, in under seven minutes.

<video controls preload="metadata" poster="/uploads/how-to-go-live/poster.png" style="width:100%;border-radius:8px;">
  <source src="/videos/how-to-go-live.mp4" type="video/mp4" />
</video>

---

## Related Articles

- [How to Connect Airbnb, Booking.com and MakeMyTrip, Step by Step](/getting-started/connect-airbnb-booking-com-makemytrip/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [I Started My Trial and Connected My Listings. Now What?](/getting-started/started-trial-connected-listings-now-what/)
