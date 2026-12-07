---
title: Setting Up a Guesthouse or Boutique Hotel with Several Rooms
description: Set Number of units for identical rooms, match your SympleHost setup to how Airbnb and Booking.com list your property, and let the calendar manage that inventory across your channels.
category: platform-guides
section: Listings & pricing
sectionOrder: 2
tags:
  - Listings
  - Number of units
  - Rooms
  - Calendar
  - Channel Manager
date: '2026-12-02'
draft: false
---

## Who This Is For

Use this guide if you run a **guesthouse**, **boutique hotel** or **serviced apartment building** with several rooms or units that guests book separately.

In SympleHost, each group of **identical** rooms is one property with a **Number of units**. A guesthouse with five identical rooms is one property with **Number of units** set to **5**. You do not need a separate property for every room.

---

## The Setup Order

Set up a property with several room types and units in this order:

1. **Create the properties in SympleHost first.** Add one manual property for each room type, and set its **Number of units**. Don't import room types from an OTA: an imported property starts with **Number of units** set to 1. Importing is only fine for an Airbnb or VRBO listing that sells one room or a whole home and isn't in SympleHost yet (see [Connect your channels](#connect-bookingcom-expedia-agoda-tripcom-makemytrip-airbnb-or-vrbo)).
2. **Connect your first OTA.** In **Channel Manager**, connect the channel and map each of its room types to the matching SympleHost property.
3. **Connect the next OTA the same way.** Map its room types to the same SympleHost properties. Repeat for each channel, one at a time.

Every channel then reads from the same SympleHost properties, so a booking on one channel updates availability on all the others.

---

## How Number of Units Works

- **One property, one inventory.** The property holds the shared details: name, address, description, photos, amenities, house rules, cancellation policy and pricing.
- **Number of units** is how many identical rooms or apartments you sell under this property. Each unit can take its own booking on the same night.
- **The calendar handles availability.** Each booking or block uses one unit. While at least one unit is free, the date stays bookable. When every unit is booked or blocked, the date is unavailable.

For example, if **Number of units** is **5** and three units are booked for 12 March, SympleHost shows **2** units available that night, and sends **2** to your connected channels.

---

## Match Your Setup to Your Booking Channels

Airbnb and the hotel-style channels describe the same building in different ways. Your SympleHost setup has to line up with each channel you connect, or availability will not match.

| Channel | How the channel lists your rooms | How it connects to SympleHost |
|---|---|---|
| **Booking.com, Agoda, Expedia, Trip.com, MakeMyTrip** | One property with **room types**. Each room type has a number of rooms (for example "Deluxe Double × 5"). | Each channel room type is mapped to **one SympleHost property**. The channel's room count follows that property's **Number of units**. |
| **Airbnb, VRBO** | Each listing is a separate listing. | Each Airbnb or VRBO listing is linked to **one SympleHost property**. One SympleHost property can be linked to only **one** listing on each of these channels. |

### Different room types

If you sell different kinds of rooms, for example 3 Deluxe rooms and 2 Standard rooms, create **one SympleHost property per room type**:

- **Deluxe Room**, Number of units **3**
- **Standard Room**, Number of units **2**

Then map the Booking.com "Deluxe" room type to the Deluxe property and the "Standard" room type to the Standard property.

### When your channels list different room types

Mapping is simplest when every channel has the **same room types** with the **same number of units** in each. Then each SympleHost property maps to one room type on every channel.

Your channels don't have to match exactly. For example, Booking.com may list three room types and Agoda only two:

| SympleHost property | Booking.com | Agoda |
|---|---|---|
| **Deluxe Room** (Number of units **3**) | Deluxe Double | Deluxe Room |
| **Superior Room** (Number of units **2**) | Superior Double | Not listed |
| **Standard Room** (Number of units **4**) | Standard Twin | Standard Room |

This works. Create a SympleHost property for every room type you sell on any channel. On each channel, map only the room types that channel lists. Here the Superior rooms sell on Booking.com only.

💡 **Tip:** Before you connect anything, write down which room type on each channel goes to which SympleHost property, as in the table above. Each channel room type maps to **one** SympleHost property. The room count each channel shows comes from that property's **Number of units**.

### The same rooms on Airbnb and Booking.com

One SympleHost property can be connected to Booking.com and Airbnb at the same time. Both channels then get the **same** number of available units each night, and a booking on either channel reduces availability on the other.

⚠️ **Check before you connect Airbnb:** if you list each of your identical rooms as a **separate Airbnb listing**, those listings cannot all link to the same SympleHost property, because each property links to only one Airbnb listing. [Contact support](mailto:support@symplehost.ai) before connecting, and we will help you choose the right setup for your rooms.

### Consistency checklist

Before you connect a channel, check that:

- each Booking.com, Agoda, Expedia, Trip.com or MakeMyTrip **room type** has its own SympleHost property
- the number of rooms of that room type on the channel equals **Number of units** on the SympleHost property
- each **Airbnb or VRBO listing** has its own SympleHost property
- rooms with different capacity, beds or price are **separate** properties, not units of the same property
- you know which SympleHost property each room type on each channel maps to

---

## Before You Start

Make sure you have:

- **Your company profile is set up.** Currency and timezone affect pricing and booking times. See [Setting Up Your Company Profile](/getting-started/setting-up-company-profile/).
- **Your room types and counts.** How many identical rooms of each type guests can book.
- **Room capacity and bed setup.** Maximum guests, bedrooms, beds and bathrooms for what **one** booking gets. For Booking.com, also know the exact bed types in each room (for example "1 Queen bed").
- **Photos** of the property, shared spaces and the rooms. Supported formats: JPEG, PNG or WebP, up to 10MB per image.

---

## Create the Property and Set Number of Units

1. Go to **Listings → Properties** and click **New Property**.
2. Choose **Manual** (Create from scratch).

![The New Property screen with Manual selected to create a listing from scratch](/uploads/set-room-quantity-for-guesthouses-and-boutique-hotels/01-new-property-manual.png)

3. **Basics:** enter the **Property name** and **Property type**, then set **Number of units**: identical rooms or apartments sold under this one listing.
4. **Location:** enter the address. Picking an address also sets the time zone.
5. **Stay & capacity:** set check-in and check-out times, then Max Guests, Bedrooms, Beds and Bathrooms for **one room**.
6. Click **Create draft and continue**. Your property is saved as a draft.
7. **Nightly rate:** set the price per night for one room.
8. Add **Photos**, **Description** and **Amenities**, then click **Save and finish**.

💡 **Tip:** Set capacity for one room, not for the whole building. If each room sleeps two guests, enter two as the maximum guests even when **Number of units** is five.

Repeat these steps for each room type.

---

## Name Your Rooms (Optional)

If a property has two or more units, you can give each unit a real room name, so every booking sits in a specific room.

1. Open the property and go to the **Rooms** tab.
2. Turn on **Place bookings in named rooms**. SympleHost creates Room 1 to Room 5 (for five units) and places current and upcoming bookings in them. You can rename the rooms afterwards.
3. To add more rooms, use **Add rooms** with a **Number range** (for example prefix "S-", from 101 to 105) or **Paste a list** of room names.
4. Under **Bookings from channels**, choose where a new Booking.com, Airbnb or Agoda booking goes:
   - **Put it in the lowest free room** (you can change the room afterwards), or
   - **Leave it unassigned for me to place**. It shows in the **Unassigned** row on the calendar until you pick a room.

⚠️ **Adding or deactivating rooms changes Number of units.** Connected channels get the new room count and availability, and your bill changes with it:

- **Adding rooms** raises your bill. The extra cost for the rest of the current billing period is added to your next invoice.
- **Removing rooms** lowers your bill. The unused part of the current period is credited on your next invoice.
- If your account is on the older per-property plan, the room count doesn't change your bill.

To close a room for a few nights, block it on the calendar instead. Blocking doesn't change your bill.

---

## Check Availability on the Calendar

Open **Calendars → Properties** and find the property. For a property with more than one unit, the calendar shows:

- a **×N** badge next to the property name (for example **×5**)
- one row per unit (**Unit 1**, **Unit 2**, …), or one row per room name if you named your rooms, with an **Unassigned** row first
- how many units are still available on dates when some are taken

![Calendar with 1 Bedroom Villa, marked ×5, expanded to show Unit 1 to Unit 5](/uploads/set-room-quantity-for-guesthouses-and-boutique-hotels/05-calendar-unit-lanes.png)

In this example, **1 Bedroom Villa** has 5 units (**×5**) and is expanded to show **Unit 1** to **Unit 5**.

From the calendar you can:

- see how many units are still available each night
- **Block this room** to take one room off sale while the others stay open
- **Block all rooms** to close the whole room type on every channel
- create direct reservations while units are still available
- update nightly pricing and stay rules

See [How to Manage Bookings & Your Calendar](/platform-guides/manage-bookings-and-calendar/) for the full calendar guide.

---

## Connect Booking.com, Expedia, Agoda, Trip.com, MakeMyTrip, Airbnb or VRBO

Once each property is saved, priced and has the right **Number of units**:

1. Go to **Listings → Properties** and click **Channel Manager**.
2. Click **+ Connect OTA** and choose the channel.
3. **Connect account:** for Booking.com, Expedia, Agoda and Trip.com, approve **Channex.io** as your connectivity provider in the channel's extranet, then follow the steps on screen in SympleHost. If SympleHost asks for your Booking.com or Agoda property ID before mapping, confirm it and click **Fetch rooms**. For Airbnb, sign in to your Airbnb account. For VRBO, sign in with your VRBO username and password, and enter the verification code VRBO sends you.
4. Match your rooms:
   - **Booking.com, Agoda, Expedia, Trip.com, MakeMyTrip** (**Map rooms & rates**): for each room on the channel, choose **Map** and select the SympleHost property for that room type, then pair its rate. Choose **Skip** for rooms you do not want to sync.
   - **Airbnb** (**Choose what to do with each listing**): **Map** links the listing to a property you already have. Use it for the room types you created in SympleHost first. **Import** creates a new SympleHost property with **Number of units** set to 1. Use it only for a listing that sells one room or a whole home and isn't in SympleHost yet. **Skip** leaves the listing out.
   - **VRBO** (**Choose listings**): pick each VRBO listing and link it to its SympleHost property. Create the property in SympleHost first, because VRBO doesn't import listings.
5. Finish the setup and check the connection status.
6. Connect your next channel the same way, mapping its room types to the same SympleHost properties. Connect one channel at a time, and check the first one is syncing correctly before you add the next.

SympleHost then syncs availability, rates, restrictions and reservations through Channex.io.

Channel-specific steps:

- [How to Connect Booking.com to SympleHost](/getting-started/connect-booking-com/)
- [How to Connect Expedia to SympleHost](/getting-started/connect-expedia/)
- [How to Connect Agoda to SympleHost](/getting-started/connect-agoda/)
- [How to Connect Trip.com to SympleHost](/getting-started/connect-trip-com/)
- [How to Connect MakeMyTrip to SympleHost](/getting-started/connect-makemytrip/)
- [How to Connect VRBO to SympleHost](/getting-started/connect-vrbo/)

⚠️ **Important for Booking.com:** Booking.com requires specific bed types (for example "1 Queen bed"), not just a bed count. SympleHost doesn't send bed types to Booking.com, so set them for each room type in the **Booking.com Extranet** before you connect. The **Beds in each room** list on the property's **Stay & capacity** section is only sent to channels connected through NextPax.

---

## Troubleshooting

### A channel shows the wrong number of available rooms
Check **Number of units** on the SympleHost property mapped to that room type. It must equal the number of rooms of that room type on the channel. Units already booked or blocked are subtracted automatically.

### Two room types on Booking.com share one availability count
Both channel room types are mapped to the same SympleHost property. Create a separate SympleHost property for each room type and map each one to its own property.

### A date is unavailable even though some units are free
Check the calendar for blocks on that date, including blocks from a channel sync, a linked calendar or **Block all rooms**. Also confirm **Number of units** is correct.

### I can't find my property when mapping an Airbnb listing
Each SympleHost property can be linked to only one Airbnb listing, so properties already linked to Airbnb are hidden. [Contact support](mailto:support@symplehost.ai) if your identical rooms are listed as separate Airbnb listings.

### Booking.com sync failed with "Missing bed configuration"
Booking.com needs exact bed types for each room type. A generic "2 beds" count isn't enough. Set the bed types for that room type in the **Booking.com Extranet**, then retry the sync in SympleHost.

### Booking.com says another provider is connected
Open the Booking.com Extranet and change the connectivity provider to **Channex.io**. If another channel manager is still connected, disconnect it in Booking.com before retrying in SympleHost.

---

## Key Takeaways

- Each group of **identical** rooms is one SympleHost property with a **Number of units**
- On Booking.com, Agoda, Expedia, Trip.com and MakeMyTrip, map **each room type to its own SympleHost property**, with matching room counts
- Each **Airbnb or VRBO listing** links to its own SympleHost property; one property links to only one listing on each of these channels
- One property can be on Airbnb and Booking.com at the same time, and both get the same availability
- Name your rooms on the **Rooms** tab if you want every booking in a specific room
- Create, price and set **Number of units** first, then connect channels from **Channel Manager**, one at a time
- Channels can list different room types (for example three on Booking.com and two on Agoda), as long as you know which SympleHost property each one maps to

---

## Related Articles

- [Adding a Listing Manually](/getting-started/adding-a-listing-manually/)
- [How to Import or Connect Listings from an OTA](/getting-started/import-listings-from-ota/)
- [Before You Connect Airbnb](/getting-started/before-you-connect-airbnb/)
- [How to Link Property Calendars](/platform-guides/link-property-calendars/)
- [How to Set Up Your Pricing & Rate Rules](/platform-guides/set-up-pricing-and-rate-rules/)
- [How to Manage Bookings & Your Calendar](/platform-guides/manage-bookings-and-calendar/)
