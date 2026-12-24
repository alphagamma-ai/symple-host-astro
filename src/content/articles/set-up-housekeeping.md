---
title: 'Set Up Housekeeping from Start to Finish'
description: 'Add your cleaners, choose between the workforce portal and platform access, build a cleaning checklist, then assign cleans by hand or automatically after every checkout.'
category: platform-guides
section: Tasks & operations
sectionOrder: 0.5
tags:
  - Housekeeping
  - Cleaning
  - Workforce
  - Checklists
  - Automations
date: '2026-12-24'
draft: false
---

A guest checks out at 11:00 and the next one arrives at 3:00. This guide sets up SympleHost so the right cleaner gets the job, knows what to do, and shows you when it's done.

You will:

1. Add your cleaner
2. Give them the right access
3. Build a cleaning checklist
4. Assign a one-off job by hand
5. Automate the clean after every checkout
6. See what your cleaner sees on their phone

Prefer to watch? [The video is at the end of this page](#watch-the-whole-setup).

## Portal or Platform: Which Access Do They Need?

This is the choice people ask about most, so start here.

| | Workforce portal | Platform access |
| --- | --- | --- |
| **Best for** | People who **do** the work: cleaners, maintenance | People who **run** the work: managers, front desk |
| **How they get in** | A personal link. No sign-in needed | They sign in to the dashboard |
| **What they see** | Their own schedule and jobs | What you allow, based on their role |

**Does the work? Portal. Runs the work? Platform. Does both?** Turn on both, for example for a supervisor who also does shifts.

## Step 1: Add Your Cleaner

1. Click your profile in the top right and open **Settings**.
2. Open **Team Members** and click **Invite member**.
3. Enter their name and email address.

![Team Members page with the Invite member button](/uploads/set-up-housekeeping/01-invite-member.png)

## Step 2: Choose Their Access

Under **What do they get?**, turn on one option or both.

![What do they get? section with Platform access and Workforce portal switches](/uploads/set-up-housekeeping/02-what-do-they-get.png)

### For a cleaner: Workforce portal

1. Turn on **Workforce portal**.
2. Under **What work do they do?**, choose **Cleaning**.
3. Click **Done**.

![Workforce portal turned on with Cleaning selected](/uploads/set-up-housekeeping/03-workforce-portal-cleaning.png)

### For a manager or front desk: Platform access

1. Turn on **Platform access**.
2. Choose their role, such as **Account Manager** or **Booking Coordinator**.
3. Check what they can see and what they can change, such as guest contact data, financial info and prices.

![Platform access turned on, showing the roles and what the person can see](/uploads/set-up-housekeeping/04-platform-access-roles.png)

### Save and share the link

1. Under **Which properties?**, keep **All properties** or choose specific ones.
2. Save the member:
   - **Save & send verification email** is the best choice for most people. They become **Active** once they verify their email.
   - **Save as inactive** sends no email. You can send it later.
3. For a workforce member, copy the portal link that appears and send it to them.

![Message saying the portal link is ready to copy and send](/uploads/set-up-housekeeping/05-portal-link-ready.png)

You can copy the link again any time from **Operations → Workforce**.

![Workforce list with a Copy portal link button for each person](/uploads/set-up-housekeeping/06-workforce-list.png)

### Get them ready for automatic jobs

Automations only pick a cleaner from "Anyone available" if they are **Active** and have **working hours**. A new cleaner has no hours until you set them.

**1. Check they are Active.** If you saved them as inactive, go to **Settings → Team Members**, click their status and choose **Send verification email**. They show as **Active** once they verify. Until then the status says **Inactive**, or **Using job link** if they have already opened their portal.

![Status menu for a member who is not active yet, with the Send verification email option](/uploads/set-up-housekeeping/06b-send-verification.png)

**2. Set their working hours.** Click their name, open the **Availability** tab, choose the days they work, set the hours and click **Save schedule**. Use the hours when cleans really happen, because a job must fit inside them.

![Availability tab with working days and hours set for a cleaner](/uploads/set-up-housekeeping/06c-working-hours.png)

Without these two steps, their portal link still works and you can still assign them jobs by hand.

> **Keep the link private.** Anyone who has it can open that person's portal. A link works for 90 days. If it stops working, copy a new one and send it again.

## Step 3: Build a Cleaning Checklist

1. Go to **Operations → Task Templates** and click **Create Task Template**.
2. Name it, for example **Checkout turnover**, and choose the **Cleaning** category.
3. Under **Checklist Template**, click **Add Item** for each thing that must be done:
   - **Photo Required** where you want proof, such as a made-up bedroom. You can ask for before photos, after photos, or both.
   - **Text Item** for simple steps, such as "Bathroom cleaned, towels replaced".
   - **Yes / No** for questions, such as "Anything broken or missing?"
4. Click **Create Task Template**.

![Checklist with a photo item, a text item and a yes or no question](/uploads/set-up-housekeeping/07-checklist-items.png)

You can now reuse it for every clean. If your properties need different steps, see [Create Task Templates and Operational Checklists](/platform-guides/create-task-templates-and-checklists/).

## Step 4: Assign a One-Off Job by Hand

Use this for extra cleans, or while you are still testing your checklist.

1. Go to **Operations → Command Center** and click **New Task**.
2. Pick your template. The checklist comes with it.

![New task with the Checkout turnover template and its checklist](/uploads/set-up-housekeeping/08-pick-a-template.png)

3. Under **Assign To**, choose your cleaner.
4. Set **Entity Type** to **Listing** and select the property.
5. Set the **Due Date** and time, then click **Create Task**.

![New task assigned to a cleaner, with the property and due date set](/uploads/set-up-housekeeping/09-who-where-when.png)

The job now shows on the board with the cleaner's name, due time and checklist progress.

![Command Center listing the new task with its assignee and checklist progress](/uploads/set-up-housekeeping/10-task-on-the-board.png)

## Step 5: Automate the Clean After Every Checkout

1. Go to **Operations → Automations** and click **New Automation**.
2. Under **Quick start**, choose **Post-checkout cleaning**.

![Automation quick start options, including Post-checkout cleaning](/uploads/set-up-housekeeping/11-automation-quick-start.png)

3. Read the rule like a sentence: *When a booking checks out at any property, assign task.* Change the property if the rule is only for some of them.
4. Choose **Specific task** and select your template.
5. Choose who gets it:
   - **Specific person** if the same cleaner always does it.
   - **Anyone available**, then **Cleaning team**, if you have several cleaners. SympleHost picks someone who is [Active, has working hours that day](#get-them-ready-for-automatic-jobs) and is free, choosing the least busy. If nobody is, you are alerted to assign it.
6. Check **Create the task**. The quick start creates it 2 hours after checkout. If you often have guests arriving the same day, choose a shorter time.
7. Click **Create Automation**.

![Automation rule that assigns Checkout turnover to anyone available on the cleaning team](/uploads/set-up-housekeeping/12-automation-rule.png)

The automation is on as soon as you create it. Use the switch beside it to pause it.

![Post-checkout cleaning automation switched on in the list](/uploads/set-up-housekeeping/13-automation-on.png)

### By hand or automatic?

| Use | When |
| --- | --- |
| **By hand** | One-off jobs, extra cleans, urgent fixes |
| **Automation** | Anything that happens after every checkout or on a schedule |

## Step 6: What Your Cleaner Sees

Your cleaner opens their link on their phone. There is no app to install and no password.

1. They open the job and tap **Accept**.
2. On the day of the job, they tap **Start task**. It can't be started earlier.
3. They work through the checklist and add the photos you asked for.
4. They tap **Complete Task** once every required item is done.

![Cleaner's phone showing the job, the Accept button and the checklist with photos](/uploads/set-up-housekeeping/14-cleaner-phone.png)

They can also tap **Report a problem** or **Report damage** from the same screen.

When they finish, the job moves to **Completed** in the Command Center. Open it to see the checklist and photos.

![Completed task showing the finished checklist with before and after photos](/uploads/set-up-housekeeping/15-completed-checklist.png)

## Related Articles

- [Add Workforce Members and Share the Cleaner Portal](/platform-guides/add-workforce-members-and-share-cleaner-portal/)
- [How to Add Team Members & Assign Roles](/getting-started/add-team-members-and-roles/)
- [Create Task Templates and Operational Checklists](/platform-guides/create-task-templates-and-checklists/)
- [Create and Assign Tasks in Operations](/platform-guides/create-and-assign-tasks/)
- [Set Up Operations Automations and Task Reminders](/platform-guides/set-up-recurring-task-reminders/)

## Watch the Whole Setup

About 3 and a half minutes, with sound.

<video controls preload="metadata" poster="/uploads/set-up-housekeeping/poster.png" style="width:100%;border-radius:8px;">
  <source src="/videos/set-up-housekeeping.mp4" type="video/mp4" />
</video>
