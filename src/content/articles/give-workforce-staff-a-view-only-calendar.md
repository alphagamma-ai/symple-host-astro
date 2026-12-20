---
title: "Let Workforce Staff See the Calendar Without Changing It"
description: Your cleaners or villa staff only see My work in the SympleHost app? Give them Platform access as a Booking Coordinator, turn off the change permissions, and they can see the booking calendar without changing reservations, prices or blocked dates.
category: platform-guides
section: Tasks & operations
sectionOrder: 7
tags:
  - Workforce
  - Team
  - Permissions
  - Calendar
  - Mobile app
date: '2026-12-19'
draft: false
---

Your villa staff, cleaners or maintenance team use the SympleHost app for their tasks, and now they also need to see the booking calendar. They should be able to look, but not change anything. This guide shows you how to set that up.

## Sounds Like Your Issue?

This guide is for you if any of these sound familiar:

- My staff can't see the calendar on their phones
- My cleaners only see their own tasks in the app
- I want my team to see arrivals and bookings, but not edit them
- I need a "view only" calendar for my in-villa team

## Why Workforce Staff Don't See the Calendar

A team member with only the **Workforce portal** turned on is set up for shift work. When they sign in to the SympleHost app, they see two things: **My work** (their own tasks and schedule) and their **Profile**. The calendar, reservations and the rest of the platform are not part of that view.

To show them the calendar, give them **Platform access** too. A team member can have both: they keep their workforce work, and they also sign in to the platform with a role. Then you turn off everything they shouldn't be able to change.

---

## How to Give a Staff Member a View-Only Calendar

You need to be the account owner or an Account Admin to change team members.

### Step 1: Open the Team Member

1. Click your **profile photo or name** in the top right, then choose **Settings**.
2. Click **Team Members**.
3. Find the staff member and click **Edit member**.

### Step 2: Turn On Platform Access as a Booking Coordinator

1. Under **What do they get?**, turn on **Platform access**. Leave **Workforce portal** on, so they keep their tasks and their work types (for example Cleaning or Maintenance).
2. Click **Choose a role** (or **Edit role & permissions** if a role is already set).
3. Under **What do they do?**, choose **Booking Coordinator**.

### Step 3: Choose What They Can See

Under **What can they see?**, check each switch. Choosing **Booking Coordinator** can turn these on, so look at each one:

- **Allow access to guest name**: keep it on if staff need to know who is arriving. When it's off, names show as initials.
- **Allow access to contact data**: turn it off if staff shouldn't see guest emails and phone numbers. This also hides **Messages** for this member.
- **Allow access to guest notes** and **Allow access to host notes**: turn them off unless staff need them.
- **Allow access to financial info** and **View management fee**: turn them off so staff don't see booking totals, payouts or fees.

### Step 4: Turn Off Everything They Can Change

Under **What can they change?**, turn off all three switches:

- **Can create and change reservations**: when it's off, they can still see the calendar, arrivals, bookings and quotes, but can't create, edit, move or cancel reservations.
- **Can change prices**: when it's off, they can't change nightly prices, seasons, pricing rules or OTA markups.
- **Can block and open dates**: when it's off, they can still see blocked dates, but can't block or reopen nights.

Click **Done**.

💡 **Tip:** Turning off only **Can create and change reservations** is not enough for a fully view-only calendar. Prices and blocked dates have their own switches.

⚠️ **What these switches don't cover:** Booking Coordinator is a role for people who handle guests, and these three switches don't turn all of that off. If you use online check-in in the Guest app, a Booking Coordinator can still open a booking's stay details and:

- approve or decline early check-in and late checkout requests
- add or change services on a stay
- see guests' submitted ID details and passport photos, and approve them

If your staff shouldn't do these things, don't give them Platform access for now. See [What Your Staff Can and Can't Do](#what-your-staff-can-and-cant-do) below.

### Step 5 (Recommended): Show Only the Calendar

To keep the rest of the platform out of their way:

1. Under **Which modules?**, choose **Only the ones I choose**.
2. Tick **Calendars**. You must choose at least one module.

You can also limit them to some villas under **Which properties?** → **Only the ones I choose**.

### Step 6: Save and Ask Them to Sign In Again

1. Click **Save changes**.
2. Ask the staff member to **sign out of the SympleHost app and sign back in**.

After signing in again, they open the platform with the calendar instead of only **My work** and **Profile**. Their tasks are still assigned to them as before.

---

## What Your Staff Can and Can't Do

| | With the setup above |
|---|---|
| See the calendar, arrivals and bookings | ✅ Yes |
| See guest names | Only if **Allow access to guest name** is on |
| See guest contact details, notes or money | Only if you left those switches on |
| Create, edit, move or cancel reservations | ❌ No |
| Change prices | ❌ No |
| Block or reopen dates | ❌ No |
| Approve early check-in or late checkout, or change services on a stay | ⚠️ Yes, if you use online check-in. These switches don't turn it off |
| See guests' ID details and passport photos from online check-in | ⚠️ Yes, if you use online check-in. These switches don't turn it off |
| See and update their own tasks | ✅ Yes, if **Workforce portal** is still on |

---

## Troubleshooting

### They still only see My work

Ask them to sign out of the app completely and sign back in. Then check that **Platform access** is on for them in **Settings** → **Team Members**, with **Booking Coordinator** chosen under **What do they do?**.

### They can still change something

Open the member again and check all three switches under **What can they change?**. Each one controls a different kind of change.

### I can't click Save changes

**Save changes** stays greyed out until the form is complete, and the reason is shown next to it at the bottom of the form. For example, **Choose at least one module.** means **Only the ones I choose** is selected under **Which modules?** with nothing ticked.

---

## Related Articles

- [How to Add Team Members & Assign Roles](/getting-started/add-team-members-and-roles/)
- [Add Workforce Members and Share the Cleaner Portal](/platform-guides/add-workforce-members-and-share-cleaner-portal/)
- [How to Manage Bookings & Your Calendar](/platform-guides/manage-bookings-and-calendar/)
