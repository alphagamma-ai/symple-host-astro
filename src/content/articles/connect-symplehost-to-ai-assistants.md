---
title: Connect SympleHost to Claude & Other AI Assistants (MCP)
description: Connect your SympleHost account to Claude (and any MCP-capable AI tool) so you can ask about your properties, bookings, guests, reviews, and finances in plain language — and let your assistant draft replies, manage tasks, and update your calendar with your permission. Step-by-step setup for Claude on the web and Claude Desktop, what the assistant can see and do, and how your data stays safe.
category: platform-guides
section: AI & API
sectionOrder: 1
tags:
  - AI
  - MCP
  - Claude
  - Integrations
  - Automation
date: '2026-06-18'
draft: false
---

**Connect your SympleHost account to Claude — or any AI assistant that supports MCP — and just ask about your properties in plain language. "Which guests check in this weekend?" "How much did I make last month?" "Draft a reply to the guest asking about late check-out." "Block June 20–22 on the Bali villa." Your assistant reads your real SympleHost data and, with your permission, takes action on it.**

---

> **TL;DR:** SympleHost offers a secure connector (built on the open **MCP** standard) that links your account to AI assistants like Claude. To set it up, open your AI app's connector settings, paste **`https://mcp.symplehost.ai/mcp`**, and sign in with Google or your SympleHost email and password. The whole thing takes about two minutes. The assistant can look things up — including your dashboard, reviews, payments, and financial reports — and, with **action** access, reply to guests and reviews, manage tasks, and update calendar and pricing. Most AI apps ask you before running an action. You sign in on SympleHost's own login page — the AI never sees or stores your password — and the assistant can only ever see what your own role lets you see in the web app. Remove the connector in your AI app any time to disconnect.

---

## What Is MCP, in Plain Terms?

**MCP** (Model Context Protocol) is an open standard that lets an AI assistant talk to an outside service — securely and only with your permission. Think of it as a **universal adapter** between your AI app and SympleHost.

Without MCP, an AI assistant has no idea what's in your SympleHost account. With the SympleHost connector switched on, your assistant can look up your listings, bookings, guests, conversations, reviews, tasks, and finances — and, if you allow it, do things like reply to a guest or block a date.

A few things worth knowing up front:

- **It's the same data you already see.** The assistant connects *as you*. It can only see and do what your SympleHost role allows — the same listings, the same guest details (with the same privacy masking) you'd see if you logged in to the web app yourself.
- **You're always in control.** Anything that *changes* your account needs the action permission, most AI apps ask you before each action, and you can remove the connection any time.
- **It works with more than just Claude.** This guide focuses on Claude (the most common choice), but the same connector works with any AI tool that supports remote MCP — see [Using Other AI Tools](#using-other-ai-tools-advanced) near the end.

---

## What You Can Do With It

Once connected, you talk to your account in normal language. Here are real examples of what to ask.

### Ask about your business (read-only — always available)

- "How many properties do I have, and what are they?"
- "Which guests check in this weekend?"
- "Show me all bookings for the Seminyak villa next month."
- "Is the beach house available July 10–14, and what's the nightly rate?"
- "What's the latest unanswered message in my inbox?"
- "List my open tasks by priority — and what's overdue?"
- "Summarise this guest's conversation history before they arrive."
- "What's happening today?" *(arrivals, departures, open messages, and anything that needs attention)*
- "Which reviews haven't I replied to yet?"
- "How much did I make last month, per property?"
- "How are bookings for December looking compared with last year?"
- "Which guests still owe me a payment?"
- "Are there any unassigned tours or transfers this week?"

### Take action (requires "action" permission — you approve this during setup, and most AI apps ask before each action)

- "Draft a friendly reply to the guest asking about early check-in." *(then: "Send it.")*
- "Create a cleaning task for the Bali villa on Friday and mark it high priority."
- "Block June 20–22 on the mountain cabin — I'm using it personally."
- "Set the nightly price to $180 for the long weekend on the lake house."
- "Draft a reply to that 3-star review, thank them, and mention we've fixed the Wi-Fi." *(then: "Post it.")*

Here's the full picture of what the assistant can access:

**What it can look up (read)**

| Area | What the assistant can see |
|---|---|
| Account | Your profile, account, subscription, and what your role allows |
| Listings | Your properties — search, list, and full details |
| Bookings & reservations | Bookings and OTA reservations, filtered by property, status, or dates — **read-only by design** |
| Availability & calendar | Per-day availability, nightly rates, blocked dates, and "is X–Y free?" checks |
| Inbox | Your unified conversations across WhatsApp, email, SMS, Instagram, Facebook, and OTAs |
| Reviews | Guest reviews from your OTAs and direct bookings in one list — filter by rating, platform, or whether you've replied |
| Guests | Your guest list and profiles (personal details masked according to your role) |
| Tasks | Operational tasks by status and priority, plus what's overdue, due today, unassigned, or tied to a stay |
| Services | Your services (tours, transfers, lessons), their bookings, staff assignment, and free slots on a given day |
| Dashboard | The same numbers as your Overview: revenue, average nightly rate, occupancy, upcoming check-ins and check-outs, and what needs attention |
| Finances | Profit & loss, revenue already on the books, booking pace vs last year, owner statements, payments (including unpaid balances), payouts, and expenses |

**What it can do (action — only if you grant permission)**

| Action | What it does |
|---|---|
| Reply to a guest | Sends a message in an existing conversation, on that guest's channel |
| Manage tasks | Creates tasks; updates status, priority, or assignee; marks them complete |
| Block / unblock dates | Blocks or frees a calendar date |
| Update pricing | Sets the nightly price for specific dates |
| Respond to a review | Posts a reply to a guest review. The reply is public on the OTA |

> 💡 **Bookings and money are read-only on purpose.** Your assistant can look at bookings, reservations, and payments all day long, but it can never create, change, or cancel a booking, or charge or refund a guest. That's a deliberate safety decision — booking changes always go through SympleHost or your channel.

---

## What You'll Need Before You Start

- **A SympleHost account.** You'll sign in during setup the same way you sign in to the web app — with **Continue with Google**, or with your SympleHost email and password. Connecting never creates a new account, so use the Google account or email you already sign up with.
- **An AI app that supports MCP connectors.** This guide covers **Claude on the web** (`claude.ai`) and **Claude Desktop**. Other MCP-capable tools work too — see [the advanced section](#using-other-ai-tools-advanced).
- **Two minutes.** That's genuinely all the setup takes.

> 💡 **Your role decides what the assistant sees.** The connector respects your SympleHost permissions exactly. If your role hides certain listings or masks guest contact details in the web app, the assistant sees the same restricted view. Connecting an AI assistant never gives it more access than you already have.

---

## How to Connect (Claude on the Web)

### Step 1: Open Claude's connector settings

1. Go to **[claude.ai](https://claude.ai)** and sign in.
2. Open **Settings**, then go to **Connectors**. In the current Claude interface, connectors live under **Customize → Connectors** — if Settings shows a *"Connectors have moved to Customize"* note, click through to get there.
3. Click the **+** button at the top of the connectors list and choose **Add custom connector**.

![Claude's Settings → Connectors screen with the "Add custom connector" dialog open and the SympleHost MCP URL pasted into the URL field](/screenshots/connect-symplehost-to-ai-assistants/connectors-add-custom-connector.png)

### Step 2: Paste the SympleHost connector URL

In the dialog, give it a **Name** (e.g. "SympleHost") and paste this into the **Remote MCP server URL** field:

```
https://mcp.symplehost.ai/mcp
```

You can leave **Advanced settings** (the optional OAuth client ID/secret) empty. Click **Add**.

> ⚠️ **Use the exact URL,** including the `/mcp` at the end. If you leave it off or mistype it, the connection won't complete.

### Step 3: Sign in with your SympleHost account

A SympleHost sign-in page opens. Sign in the way you normally do:

- **Signed up with Google?** Click **Continue with Google** and pick the Google account you use for SympleHost.
- **Otherwise,** enter your **SympleHost email and password** — the same ones you use for the web app.

![The SympleHost-hosted sign-in page that opens during the connect flow, asking for email and password](/screenshots/connect-symplehost-to-ai-assistants/symplehost-login-page.png)

> 🔒 **You're typing your password into SympleHost, not into Claude.** This sign-in page is run by SympleHost (on mcp.symplehost.ai), and Google sign-in goes through Google's own page. The AI app never sees, receives, or stores your password — it only receives a secure, revocable access token after you sign in. More on this in [Is My Data Safe?](#is-my-data-safe)

### Step 4: Choose what the assistant is allowed to do

After signing in, you'll see a **permission screen** listing what your AI app is asking for:

- **Read access** — looking up listings, bookings, guests, the inbox, and tasks.
- **Action access** — replying to guests and reviews, managing tasks, and updating your calendar and pricing.

The screen shows the permissions your AI app requested. Most AI apps, including Claude, request both. Review them and approve.

![The permission/consent screen showing the read and action permissions your AI app requested, with an approve button](/screenshots/connect-symplehost-to-ai-assistants/consent-permissions-screen.png)

> 💡 **Not sure?** Keep the action tools on "always ask" in your AI app's connector settings, so nothing changes without your OK.

### Step 5: You're connected

You'll land back in Claude with **SympleHost** listed as a connected connector. That's it — start a new chat and ask it something.

![The Claude connectors list showing SympleHost as "Connected"](/screenshots/connect-symplehost-to-ai-assistants/connected-confirmation.png)

---

## How to Connect (Claude Desktop)

Claude Desktop uses the same connector flow:

1. Open **Claude Desktop**.
2. Go to **Settings → Connectors**.
3. Click **Add custom connector**.
4. Paste **`https://mcp.symplehost.ai/mcp`** and confirm.
5. Sign in with Google or your SympleHost email and password, then review and approve the permissions on the permission screen.

Once it shows as connected, you can use it in any conversation.

---

## Read vs. Action: Choosing What It Can Do

It helps to think of the connection in two levels:

- **Read** — the assistant can answer questions and summarise.
- **Action** — the assistant can also reply to guests and reviews, manage tasks, and update your calendar and pricing.

Most AI apps, including Claude, ask you before running an action, and you can set this per tool in the app's connector settings. SympleHost doesn't add its own confirmation step, so if you want the assistant to only read, set the action tools to "always ask" or turn them off in your AI app.

A few guardrails worth repeating:

- **Bookings are always read-only**, regardless of what you grant.
- **Pricing and date changes are explicit.** The assistant updates a date or price only when you tell it to, for the specific dates you name.

---

## Your First Conversation

To confirm everything works, start a new chat in Claude and try a simple read request:

> *"Using SympleHost, how many properties do I have and what are their names?"*

Claude will ask to use the SympleHost connector the first time (approve it), then answer with your real listings. Once that works, try a more useful one:

> *"Which of my properties have guests checking in within the next 7 days?"*

If you granted action access, test a safe write:

> *"Create a task to restock toiletries at [your property] tomorrow, low priority."*

…then check **Tasks** in SympleHost — the task should be there.

---

## Get More Out of It: the SympleHost Host Assistant Skill

The connector gives your assistant access to your account. The free **SympleHost Host Assistant skill** teaches it how to work like a co-host: a morning briefing in one question, inbox triage with drafted replies, review responses, price changes with a before-and-after table, and money questions — always asking before it changes anything.

Adding it takes a minute in Claude. See **[Use the SympleHost Host Assistant Skill in Claude](/platform-guides/symplehost-host-assistant-skill/)**.

> 💡 **Mention "SympleHost" in your prompt** when you want the assistant to use your account data, especially in the first few messages. Once it's in the flow of the conversation, it'll keep using the connector naturally.

---

## Is My Data Safe?

Short answer: yes — the connector was designed so that linking an AI assistant never weakens your account security. Here's how, in plain terms:

- **Your password is never shared with the AI.** You type it into SympleHost's own sign-in page. The AI app only ever receives a temporary, revocable access token — never your password, and never your underlying SympleHost login.
- **The assistant only sees what *you* can see.** It connects as you, so your existing permissions, the listings you can access, and the privacy masking on guest details all apply exactly as they do in the web app.
- **Actions need action access.** Anything that changes your account needs the action permission, and most AI apps ask you before running an action. Bookings and payments can't be changed at all.
- **You can disconnect any time.** Remove the connector in your AI app. If your app revokes the token when you remove it, access stops at once; otherwise the short-lived access token expires within an hour.
- **Bank-grade handling under the hood.** Access tokens are encrypted at rest, and connections use modern OAuth 2.1 security (the same family of standards behind "Sign in with…" buttons across the web).

> 🔒 **Rule of thumb:** the connector can never do more than *you* can do in SympleHost, and you can pull the plug any time.

---

## Using Other AI Tools (Advanced)

The SympleHost connector is built on the open MCP standard, so it isn't limited to Claude. Any AI tool that supports **remote MCP connectors with sign-in** can use the same URL:

```
https://mcp.symplehost.ai/mcp
```

- **Claude Code** (command line) — add it in one line:
  ```bash
  claude mcp add --transport http symplehost https://mcp.symplehost.ai/mcp
  ```
  The first tool call opens the SympleHost sign-in flow in your browser.
- **ChatGPT** (developer-mode connectors), **Cursor**, and other MCP-capable clients — add the same URL as a custom/remote MCP connector and sign in when prompted. The exact menu names differ per app, but the flow is the same: paste the URL → sign in with Google or your SympleHost email and password → approve access.

The security model is identical no matter which tool you use: SympleHost handles the login, the tool gets a revocable token, and you can disconnect any time.

---

## How to Disconnect

To stop an AI assistant from accessing your SympleHost account:

1. Open the connector settings in your AI app (e.g. **Claude → Settings → Connectors**).
2. Find **SympleHost** and **remove / delete** the connector.

If your AI app revokes the token on removal, access stops at once; otherwise the short-lived access token expires within an hour. To use the assistant with your account again later, just reconnect with the steps above.

---

## Troubleshooting

### "Invalid email or password" when signing in
- Double-check you're using your **SympleHost** email and password (not your AI app's login).
- **Signed up with Google?** Use **Continue with Google** instead of the email and password fields.
- Too many failed attempts in a row will pause logins briefly for security — wait a few minutes and try again.

### "Continue with Google" says there's no account
- Connecting never creates a SympleHost account. Pick the Google account you signed up to SympleHost with, or [create your SympleHost account](/getting-started/creating-your-account) first.

### The connection won't add / "couldn't connect"
- Make sure the URL is exactly **`https://mcp.symplehost.ai/mcp`**, including the `/mcp` ending and `https://`.
- Try again in a few moments — a momentary network hiccup can interrupt the sign-in popup.

### The assistant says it can't do something / "doesn't have permission"
- That action needs **action access**. Check that the action tools aren't turned off in your AI app's connector settings. If your app didn't request action access, remove the connector and reconnect, then approve action access on the permission screen.
- Remember **bookings and payments are read-only** — the assistant can read them but never change them, by design.

### The assistant can't open financial reports, payouts, or expenses
- These need the **Financial reports** module on your SympleHost plan, and a role that can see finances. If your plan or role doesn't include them, the assistant can't see them either.

### The assistant can't see a property or a guest's contact details
- The connector respects your SympleHost role. If your role can't see that listing, or masks guest contact info in the web app, the assistant sees the same limited view. Ask an Account Admin if you think your permissions need adjusting.

### It answers from general knowledge instead of my account
- Mention **"SympleHost"** in your prompt (e.g. *"Using SympleHost, list my…"*) so it knows to use your connected account, and approve the connector if it asks.

---

## Key Takeaways

- The SympleHost connector links your account to Claude (and other MCP-capable AI tools) using the open **MCP** standard.
- Setup is one URL — **`https://mcp.symplehost.ai/mcp`** — plus Google sign-in or your SympleHost email and password, in about two minutes.
- The connection can **read** your account — including your dashboard, reviews, and finances — and, with **action access**, reply to guests and reviews, manage tasks, and update your calendar and pricing. Most AI apps ask before each action.
- Your **password is never shared with the AI**, the assistant only sees **what your role allows**, and **bookings and payments stay read-only**.
- Add the free **Host Assistant skill** to turn the connection into a co-host that briefs you, drafts replies, and asks before every change.
- **Disconnect any time** by removing the connector in your AI app.

---

## Related Articles

- [Use the SympleHost Host Assistant Skill in Claude](/platform-guides/symplehost-host-assistant-skill/)
- [SympleHost Partner API Reference](/platform-guides/symplehost-partner-api-reference/)
- [Connecting Messaging Integrations](/platform-guides/connecting-messaging-integrations)
- [Autopilot, Automated Messages, and AI Co-Host](/platform-guides/setting-up-autopilot)
- [Using Messages: the unified guest inbox](/platform-guides/inbox-communicate-with-guests)
- [Navigating SympleHost](/getting-started/navigating-symplehost)
