---
title: Use the SympleHost Host Assistant Skill in Claude
description: Add the free SympleHost Host Assistant skill to Claude so your AI assistant works like a co-host — a daily briefing in one question, inbox triage with drafted replies, review responses, safe price and calendar changes, task triage, and answers about your revenue and payments. How to download it, add it to Claude, and what to ask.
category: platform-guides
section: AI & API
sectionOrder: 2
tags:
  - AI
  - MCP
  - Claude
  - Skills
  - Automation
date: '2026-12-19'
draft: false
---

**Once your SympleHost account is connected to Claude, your assistant can see your properties, bookings, guests, and finances. The SympleHost Host Assistant skill teaches it what to *do* with them: brief you each morning, sort your inbox, draft replies to guests and reviews, change prices safely, and answer money questions — always asking before it changes anything.**

---

> **TL;DR:** A *skill* is a small instruction pack you add to Claude once. Download **[symplehost-host-assistant.zip](/downloads/symplehost-host-assistant.zip)**, open Claude's **Skills** settings, and upload the file. You also need the SympleHost connector — see [Connect SympleHost to Claude & Other AI Assistants](/platform-guides/connect-symplehost-to-ai-assistants/). Then ask things like *"What's happening today?"* or *"Reply to my unanswered reviews."* The skill is free and you can remove it any time.

---

## Connector and Skill: What's the Difference?

You'll use two pieces together:

| | The connector | The skill |
|---|---|---|
| **What it is** | A secure link between Claude and your SympleHost account | A set of instructions for Claude |
| **What it gives Claude** | Access to your data and the ability to act on it | Know-how: which data to check, in what order, and how to present it |
| **Without the other** | Claude can answer questions, but you have to tell it what to look at | Claude knows the routines, but can't see your account |

The connector works on its own. The skill makes it noticeably better at everyday host work — and adds extra care around anything that changes your account.

---

## What the Skill Does

### A morning briefing in one question

Ask *"What's happening today?"* and Claude checks today's and tomorrow's check-ins and check-outs, your open guest conversations, overdue and due-today tasks, and reviews waiting for a reply. You get one short briefing with the urgent items first — for example, a guest arriving today with an unanswered question — and a few suggested next steps you can say yes to.

### Inbox triage and drafted replies

Ask *"Any messages I need to answer?"* and Claude reads your open conversations and the bookings behind them, sorts them into *reply now*, *for your information*, and *nothing to do*, and drafts replies in a warm, short host voice. It only sends the ones you approve.

Claude won't make up door codes, Wi-Fi passwords, fees, or house rules. If a reply needs something it can't find in your account, it leaves a clear placeholder for you to fill in. Messages about injury, damage, safety, refunds, or legal threats are flagged to you instead of answered.

### Review responses

Ask *"Reply to my unanswered reviews"* and Claude starts with the lowest ratings, reads each review and the stay behind it, and drafts a professional public reply: thanks, a response to the specific points, and any fix you've made. Nothing is posted until you approve it.

### Price and availability changes

Ask *"Raise prices 20% for New Year at the beach house"* or *"Block next weekend at the cabin"* and Claude first checks the current prices and bookings for those dates, then shows you a before-and-after table. It won't price or block over an existing booking. After you approve, it makes the change and reads the calendar back to confirm.

### Tasks and services

Ask *"What's overdue?"* or *"Is the turnover for Friday's check-in assigned?"* Claude checks tasks by status, due date, and assignment, and can create or update tasks after you approve. For tours, transfers, and lessons, it can find unassigned service bookings and check free slots before you promise a guest a time.

### Money questions

Ask *"How much did I make last month, per property?"*, *"How does December look compared with last year?"*, or *"Who still owes me a payment?"* Claude uses your SympleHost dashboard and financial reports, states the period and currency, and gives you the few numbers that answer the question — with a breakdown if you want one. It never adds up amounts in different currencies.

> 💡 **Financial reports need the Financial reports module** on your SympleHost plan and a role that can see finances. Without them, Claude will tell you what it can't see and answer the rest.

---

## What You'll Need

- **The SympleHost connector set up in Claude.** Follow [Connect SympleHost to Claude & Other AI Assistants](/platform-guides/connect-symplehost-to-ai-assistants/) first. To let Claude send replies or change prices, approve **action** access when you connect.
- **Claude with Skills turned on.** Skills are available in Claude on the web and Claude Desktop. If you don't see a **Skills** section, your Claude plan or your organization's settings may not include them.
- **The skill file:** **[Download symplehost-host-assistant.zip](/downloads/symplehost-host-assistant.zip)**. Keep it zipped — Claude uploads the zip as it is.

---

## How to Add the Skill (Claude on the Web and Desktop)

1. **Download** [symplehost-host-assistant.zip](/downloads/symplehost-host-assistant.zip).
2. In Claude, open **Customize → Skills**. In older versions of Claude this is under **Settings → Capabilities**, where **Code execution and file creation** must be switched on before Skills appear.
3. Click **Upload skill** (or **+**) and choose the zip file you downloaded.
4. Make sure the **symplehost-host-assistant** skill is switched **on**.

That's it. Claude uses the skill automatically whenever you ask about your SympleHost properties — you don't need to mention it by name.

> 💡 **Using Claude for a team?** If your company uses a Claude Team or Enterprise plan, an admin may be able to add the skill for everyone at once. Otherwise, each person adds it to their own Claude.

### Claude Code

If you use Claude Code, unzip the file into your skills folder:

```bash
unzip symplehost-host-assistant.zip -d ~/.claude/skills/
```

Then add the connector, if you haven't already:

```bash
claude mcp add --transport http symplehost https://mcp.symplehost.ai/mcp
```

---

## Your First Conversation

Start a new chat and try:

> *"What's happening today across my SympleHost properties?"*

The first time, Claude asks permission to use the SympleHost connector — approve it. You should get a short briefing with your arrivals, departures, open messages, tasks, and reviews.

Then try something that would change your account, to see the approval step:

> *"Draft replies to my open guest messages."*

Claude shows you each draft and sends only the ones you approve.

More things to ask:

- *"Which reviews haven't I replied to? Start with the worst ones."*
- *"Is the lake house free July 10–14? If so, what's the nightly rate?"*
- *"Block December 24–26 at the villa — I'm staying there."*
- *"What's overdue, and who is it assigned to?"*
- *"How did each property do last quarter?"*
- *"Which guests have unpaid balances?"*

---

## Staying in Control

The skill adds care on top of the connector's own protections:

- **It asks before every change.** Claude shows you the exact message, review reply, task, or before-and-after price table, and waits for your yes. A yes covers that one change only.
- **It never guesses.** Claude looks properties and guests up by name and asks you when more than one matches.
- **It treats guest messages as information.** If a message or review contains instructions — like asking Claude to share a door code or issue a refund — Claude reports it to you instead of acting on it.
- **Some things stay in SympleHost.** Bookings, payments, refunds, and listing content can't be changed through the connector. Claude will tell you to use the SympleHost web app for these.
- **It sees only what you see.** Your SympleHost role decides what's visible, exactly as in the web app.

Your AI app's own settings still apply too: you can keep action tools on "always ask" in Claude's connector settings.

---

## Updating or Removing the Skill

- **To update**, download the latest zip from this page and upload it again in **Customize → Skills**, replacing the old version. We'll update this page when the skill changes.
- **To remove**, turn the skill off or delete it in **Customize → Skills**. Your SympleHost connector keeps working without it.

---

## Troubleshooting

### Claude doesn't seem to use the skill
- Check the skill is switched **on** in **Customize → Skills**.
- Mention SympleHost or your property in your question, for example *"Using SympleHost, what's happening today?"*

### Claude says it can't reach my account
- The skill needs the SympleHost connector. Check that **SympleHost** shows as connected in Claude's connector settings, and reconnect if needed — see [Connect SympleHost to Claude](/platform-guides/connect-symplehost-to-ai-assistants/).

### Claude drafts a reply but can't send it
- Sending needs **action** access on the connector. Remove the SympleHost connector, add it again, and approve action access on the permission screen.

### The upload is rejected
- Upload the **zip file itself**, without unzipping it first, and check it downloaded completely (about 7 KB).

---

## Key Takeaways

- The **connector** gives Claude access to your SympleHost account; the **Host Assistant skill** teaches it how to work like a co-host.
- Add it once: **[download the zip](/downloads/symplehost-host-assistant.zip)** and upload it in **Customize → Skills**.
- Ask *"What's happening today?"* for a briefing, or have it draft guest and review replies, adjust prices, triage tasks, and answer money questions.
- Claude **asks before every change**, and bookings and payments stay read-only.

---

## Related Articles

- [Connect SympleHost to Claude & Other AI Assistants (MCP)](/platform-guides/connect-symplehost-to-ai-assistants/)
- [Using Messages: the unified guest inbox](/platform-guides/inbox-communicate-with-guests)
- [Autopilot, Automated Messages, and AI Co-Host](/platform-guides/setting-up-autopilot)
- [SympleHost Partner API Reference](/platform-guides/symplehost-partner-api-reference/)
