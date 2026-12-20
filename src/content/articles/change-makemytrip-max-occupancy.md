---
title: "MakeMyTrip Shows the Wrong Max Guests? How to Change a Room's Occupancy"
description: The Map from MakeMyTrip window shows fewer guests than your property sleeps, or you raised the occupancy on MakeMyTrip after connecting? Here's where the number comes from and how to change it, before and after mapping.
category: getting-started
section: Connect your listings
sectionOrder: 7
tags:
  - MakeMyTrip
  - Channel Manager
  - Mapping
  - Occupancy
  - Troubleshooting
date: '2026-12-19'
draft: false
---

When you map a MakeMyTrip room in SympleHost, the number of guests it can take comes from **MakeMyTrip**, not from SympleHost. If that number is too low, you fix it in your MakeMyTrip extranet. What you do next depends on whether the room is already mapped.

## Sounds Like Your Issue?

This guide is for you if any of these sound familiar:

- **Map from MakeMyTrip** shows "Max 3 guests" for a villa that sleeps 10
- Under **Primary occupancy** I can only pick 1, 2 or 3 guests
- My MakeMyTrip channel is stuck on **Mapping**
- I raised the occupancy on MakeMyTrip after connecting, and nothing changed in SympleHost

---

## Where the Guest Numbers Come From

When you open the mapping window, SympleHost reads your rooms and rate plans from MakeMyTrip at that moment.

- **Max {n} guests** next to a room is the maximum occupancy MakeMyTrip reports for that room's rate plan. SympleHost uses the rate plan with "Standard" in its name, or the room's first rate plan. It is **not** the maximum for your whole property on MakeMyTrip, so a property set to 21 guests can still show "Max 3 guests" for a room whose rate plan only allows 3.
- For each rate you pair, the **Primary occupancy** choices are the guest counts MakeMyTrip lists for that rate plan.
- For the rate you pair with your base season, the choices also stop at the lower of the room's **Max guests** and the property's **Max Adults** in SympleHost.

---

## The Room Isn't Mapped Yet

If the room still shows as **Not mapped** (or your channel is on **Mapping**), you only need to fix MakeMyTrip and open the mapping again.

1. In your **MakeMyTrip extranet**, open the room and raise its maximum occupancy.
2. Open the room's rate plan (for example, the **EP** plan) and turn on the guest counts you want to sell, up to the new maximum.
3. In SympleHost, close the **Map from MakeMyTrip** window if it's open.
4. Go to **Channel Manager**, click **Edit** on your **MakeMyTrip** channel, then click **Not mapped**.
5. Click **Map room** next to the room. The **Map from MakeMyTrip** window opens and reads the room again from MakeMyTrip.
6. Check **Max {n} guests** and the **Primary occupancy** choices, then finish mapping the room as usual.

If the numbers haven't changed, check that you saved the room and the rate plan in the MakeMyTrip extranet, then close and open the window again.

**Max guests is right, but Primary occupancy stops lower?** Check the property's **Max Adults** in SympleHost. On the base season's rate, you can't pick more guests than the property's **Max Adults**.

---

## The Room Is Already Mapped

When you map a room, SympleHost saves the room's **Max guests** from MakeMyTrip (or the property's **Max Adults**, if that is lower). Depending on how the room was set up, its rates then have either one price for every guest count, or a separate price for each guest count up to that number.

Either way, that number is set **when you map the room**. If you raise the occupancy on MakeMyTrip afterwards, SympleHost doesn't pick up the new number, so the steps below are the same for every room.

To use the new occupancy, you map the room again. A mapped room doesn't appear in **Map from MakeMyTrip** any more, and MakeMyTrip connects as one hotel with all its rooms, so its rooms can't be disconnected one by one. You disconnect that MakeMyTrip hotel, then connect it again.

### Before You Start

Disconnecting stops all availability, rate and booking sync between SympleHost and that MakeMyTrip hotel, for every room in it, until you connect and map again.

Only the hotel you disconnect is affected. If you have other MakeMyTrip hotels connected to SympleHost, they keep syncing as usual.

- Do it at a quiet time, and have everything ready to reconnect straight away: your **MakeMyTrip Hotel ID** and your **access token**.
- Check upcoming MakeMyTrip bookings in SympleHost before you start.

### Steps

1. In your **MakeMyTrip extranet**, raise the room's maximum occupancy and turn on the guest counts on its rate plan, as described above. In SympleHost, check that the property's **Max Adults** is at least the new number.
2. In SympleHost, go to **Channel Manager** and click **Edit** on the **MakeMyTrip** channel for that hotel.
3. Click **Disconnect** at the top of the panel. Read the confirmation and click **Disconnect** again.
4. Wait until the disconnect finishes.
5. Connect MakeMyTrip again with your Hotel ID and access token. See [How to Connect MakeMyTrip to SympleHost](/getting-started/connect-makemytrip/).
6. In **Map rooms**, check that **Max {n} guests** now shows the new number, choose your **Primary occupancy**, and map your rooms.

---

## Key Takeaways

- **Max guests** and the **Primary occupancy** choices come from the room's rate plan on MakeMyTrip, not from your property total
- Not mapped yet: fix it on MakeMyTrip, then open **Map from MakeMyTrip** again
- Already mapped: the room's max guests was saved when you mapped it, so raise the occupancy on MakeMyTrip, disconnect that MakeMyTrip hotel, then reconnect and map again
- Disconnecting affects only that one MakeMyTrip hotel; your other MakeMyTrip hotels keep syncing
- On the base season's rate, choices also stop at the property's **Max Adults**

Still stuck? Email **support@symplehost.ai** or use the support option inside SympleHost. Tell us the property name and the MakeMyTrip room's **Remote ID**, shown under the room name in the mapping window.

---

## Related Articles

- [How to Connect MakeMyTrip to SympleHost](/getting-started/connect-makemytrip/)
- [How to Import Airbnb and Connect OTA Channels](/getting-started/import-listings-from-ota/)
- [How to Set Markups for All OTAs](/platform-guides/set-channel-markups/)
- [Integrations, Channels, Reviews & Troubleshooting FAQs](/platform-guides/faqs-integrations-and-troubleshooting/)
