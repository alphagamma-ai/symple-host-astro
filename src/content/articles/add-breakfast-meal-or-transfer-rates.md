---
title: "How to Add a Rate with Breakfast, Meals or Airport Transfer"
description: "Added a new rate in your Booking.com, MakeMyTrip or Agoda extranet? Create the same rate in SympleHost, then map the two so the price stays up to date."
category: platform-guides
section: Listings & pricing
sectionOrder: 2
tags:
  - Pricing
  - Offerings
  - Rate mapping
  - Channel Manager
  - Breakfast
date: '2027-01-01'
draft: false
---

When you add a new rate in a channel's extranet (the channel's own website for hosts), SympleHost doesn't create it for you. You do three things:

1. Create the rate **in the extranet**.
2. Create the same rate **in SympleHost**, as an **offering**.
3. **Map** the two, which means telling SympleHost which rate matches which.

Until a rate is mapped, SympleHost doesn't update its price. You manage that price in the extranet yourself.

This guide is for **Booking.com, MakeMyTrip, Agoda and Tiket.com**, where SympleHost can update several rates for one room.

⚠️ **On Expedia, Trip.com and Traveloka, SympleHost updates only one rate per room**, even if you match more. Email support@symplehost.ai before you add a second rate on those channels, so we can check which one is being updated.

## Example: One Villa, Four Rates

Palm Grove Villa costs ₹12,000 a night for the room only. The host adds three new rates:

| Rate in the extranet | What to create in SympleHost | Price per night |
| --- | --- | --- |
| Room only | Nothing new. This is your base rate | ₹12,000 |
| With breakfast | An offering that adds ₹1,500 | ₹13,500 |
| With breakfast and lunch | An offering that adds ₹3,000 | ₹15,000 |
| With pick-up and drop-off | An offering that adds ₹1,000 | ₹13,000 |

When you change your base rate, the offerings change with it.

## Step 1: Create the Rate in the Extranet

1. Log in to the channel's extranet.
2. Add the new rate to the right room, and choose what it includes, such as breakfast.
3. Give it a clear name, such as **With breakfast and lunch**.
4. Save it.

What the rate includes is set in the extranet. SympleHost sends the price.

## Step 2: Create the Same Rate in SympleHost

1. Click **Listings** and open your listing.
2. Click **Price Settings**.
3. Check that your base rate is saved.
4. Under **Offerings**, click **Add Offering**.
5. Enter the same name you used in the extranet.
6. Choose **Increase by $** for a fixed amount, or **Increase by %** for a percentage. The **$** is only a label. The amount uses your listing's currency.
7. Enter the amount and check the new price shown next to it.
8. Click **Add Offering** to save. Repeat for each new rate.

![Example of the Offerings section in Price Settings, with two offerings and the Add Offering button below them](/uploads/how-to-go-live/offerings.png)

*Example screen.*

⚠️ **Use Add Offering, not Add Rate Plan.** Rate plans are for dates, such as weekends and high season. They don't appear when you map your rates.

### Work out the right amount

An offering adds one amount **per night, for the whole room**.

- **Meals:** multiply the meal price by the number of guests you normally host. Breakfast at ₹375 each for 4 guests is ₹1,500.
- **Pick-up and drop-off:** you provide the transfer once, but the offering is added every night. If the transfer costs ₹3,000 and guests usually stay 3 nights, add ₹1,000. A 1-night guest then pays ₹1,000, and a 5-night guest pays ₹5,000.

💡 **Tip:** If your stays vary a lot in length, consider leaving transfers out of the nightly rate and charging for them separately.

## Step 3: Map the New Rate

First, check whether the room is already mapped.

1. Go to **Listings**, then **Channel Manager**.
2. Click **Edit** on the channel.
3. Look for your room under **Mapped** or **Not mapped**.

### The room is not mapped yet

1. Click **Not mapped**, then **Map room** next to the room.
2. Select your property.
3. Match the room-only rate to your base rate, marked **(base)**.
4. Match each new rate to its offering, marked **(offering)**.
5. If you see **Primary occupancy**, choose how many guests the price covers.
6. Click **Continue**.

![Example of the Map rooms and rates screen, with the room-only rate matched to the base rate and the other rates matched to offerings](/uploads/how-to-go-live/match-rates.png)

*Example screen.*

⚠️ **Did you choose fewer guests than the room sleeps?** The extra guest price you set here also changes your prices for direct bookings and every other channel.

Use each offering once per room. If the channel has two breakfast rates, create two offerings.

### The room is already mapped

You can't add a rate to a room that's already mapped. To add one, you disconnect the channel, connect it again and map every rate, including the new one.

⚠️ **Disconnecting affects every room in that channel connection.** Prices, availability and bookings stop syncing until you've connected and mapped again, so the same nights could be sold twice. Reconnecting may also need the channel's approval.

**Not sure? Email support@symplehost.ai before you disconnect.** Send us your property name, the channel and the name of the new rate.

To do it yourself:

1. Finish Steps 1 and 2 for **all** your new rates, so you only do this once.
2. Pick a quiet time. Have your Hotel ID ready, and your access token for MakeMyTrip.
3. Write down your markup for this channel, and check your upcoming bookings.
4. In **Channel Manager**, click **Edit** on the channel, then **Disconnect**. Read the message and confirm.
5. When it finishes, click **Connect OTA** and connect the channel again.
6. Map every room and rate, as shown above.
7. Check your [markup](/platform-guides/set-channel-markups/) and your upcoming bookings. Agoda and Tiket.com don't send bookings made before you connected, so check that those are still on your calendar and [add any that are missing](/platform-guides/creating-a-reservation-manually/#add-a-stay-booked-on-another-channel).

## Step 4: Check the Price

1. In **Channel Manager**, click **Edit** on the channel and open the room. Your new rate should be listed with sync on.
2. Pick one date and compare the price in SympleHost with the price in the extranet. Remember to include your markup.
3. Check a weekend or high-season date too.

## Common Questions

### I can't see my new rate when I map

Check that you saved it in the extranet, under the right room. Then close the mapping window and open it again.

### I can't see my offering in the list

Check that you created it under **Offerings**, not **Rate Plans**, and on the same listing you're mapping to.

### Can I leave the new rate unmapped?

Yes, but you need to update its price in the extranet yourself. If you choose **Don't sync** when you map, the same applies.

### Do I need to do this for every room?

Yes. Each room type is its own listing in SympleHost, with its own base rate and offerings.

## Related Articles

- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [How to Go Live with SympleHost, Step by Step](/getting-started/how-to-go-live/)
- [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)
- [How to Connect Booking.com to SympleHost](/getting-started/connect-booking-com/)
- [How to Connect MakeMyTrip to SympleHost](/getting-started/connect-makemytrip/)
