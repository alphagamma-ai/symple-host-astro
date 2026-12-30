---
title: 'Set Up Your AI Co-Host: Knowledge Base, Documents, Rules and Testing'
description: 'Teach AI Co-Host about your listings step by step — the Knowledge Base, one document per listing, a General document for shared facts, rules for how it behaves, and testing before guests see it.'
category: platform-guides
section: Messaging & guest communication
sectionOrder: 2
tags:
  - AI Co-Host
  - AI
  - Knowledge Base
  - Guest Messaging
date: '2026-11-11'
draft: false
---

> 📘 **Step 2 of 5** in [Set Up Guest Messaging: The Complete Guide](/platform-guides/get-started-with-messages-ai-and-automation/)

**AI Co-Host answers guests from what you teach it. This guide walks you through setting it up in order: the Knowledge Base, your documents, your rules, and a test before any guest sees a reply.**

---

> 🎬 **Prefer to watch?** [See the whole setup on video](#watch-the-whole-setup), or one short part at a time.

> **TL;DR:** Put instructions (how AI Co-Host should write and behave) in **Rules**. Put facts about a listing in **one document on that listing**. Put facts that are the same for every listing in **one document on General**. Then test your setup in the **Test** tab.

---

## The Three Places Information Goes

Think of AI Co-Host like a new team member. You give them a short list of house rules for how to talk to guests, a binder for each villa, and one shared binder for things that apply everywhere.

| What it is | Where it goes | Example |
| --- | --- | --- |
| **How AI Co-Host should behave** | **Rules** | "Write short, friendly replies. Never confirm a price that isn't in our documents." |
| **Facts about one listing** | A document on **that listing** | Room layout, event fees, pool rules, check-in steps for Ocean Villa |
| **Facts that are the same everywhere** | A document on **General** | Airport transfers, emergency contacts, safety tips, current promotions |

⚠️ **Important:** AI Co-Host reads documents as information to answer from, not as instructions. If you write "always reply in a formal tone" inside a document, AI Co-Host won't apply it as a rule. Instructions only work when you add them as **Rules**.

---

## Step 1: Open the Knowledge Base

1. Go to **Messages** in the sidebar.
2. Click the **AI Co-Host** tab at the top.
3. In the left menu, click **Knowledge Base**.
4. You'll see a **General** card at the top, followed by one card for each listing.

![The AI Co-Host Knowledge Base, with the General card at the top and one card per listing showing its sources and rules](/screenshots/organise-ai-co-host-knowledge/knowledge-base-general-and-listings.png)

Each card opens a page with three tabs: **Knowledge**, **Rules** and **Test**.

💡 **Tip:** A listing card that says **Inherits from General** has no knowledge of its own yet. AI Co-Host will only use what's in General for it. General knowledge is available in every conversation alongside the listing's own knowledge, so you never need to copy it onto listings. If a listing document and the General document say different things, AI Co-Host goes with the listing document.

---

## Step 2: Fill In the Basics First

AI Co-Host already reads a lot from SympleHost itself. Fill these in first, and you won't need to repeat them in a document:

- **Listing details:** address, bedrooms, capacity, check-in and check-out times, amenities, and the pets, smoking, parties and children settings.
- **Guidebook** (in **Guest books**): check-in steps, Wi-Fi, laundry, amenities and house rules. AI Co-Host reads each guidebook directly. You'll see it listed as **"[Listing name] Guidebook"** in that listing's **Knowledge** tab, and edits in Guest books update it automatically.
- **Recommendations** (in **Guest books → Recommendations**): restaurants and things to do nearby. Without them, questions like "where should we eat tonight?" go to your team.

⚠️ **Important:** AI Co-Host repeats whatever your listing and guidebook say. Check them for typos, for example a check-out time of 22:00 instead of 10:00, and fill in empty sections before you go live.

---

## Step 3: Upload One Document per Listing

Each listing's facts go in its own document, uploaded on that listing.

1. Open the listing's card.
2. Click the **Knowledge** tab.
3. Drag your file into the upload box, or click it to choose a file. AI Co-Host accepts **DOCX, TXT or CSV** files up to **25MB**. PDFs aren't supported yet, so save a PDF as DOCX or TXT first.
4. Wait until the status shows **Ready**. While it's **Processing** or **Learning…**, AI Co-Host can't use it yet.

![A listing's Knowledge tab with the quick note box, the Upload document area, and sources marked Ready, including the listing's guidebook](/screenshots/organise-ai-co-host-knowledge/knowledge-tab-upload.png)

💡 **Tip:** For a short fact, type it in **Type a quick note** and click **Teach it** instead of uploading a file. Notes work straight away.

Documents can be as long as you need. AI Co-Host searches them section by section, so:

- **Use clear headings**, for example "Events and weddings", "Fees" and "Pool and spa". Headings help AI Co-Host find the right section.
- **Write prices and numbers exactly** as you want them quoted.

For each guest question, AI Co-Host picks the few sections that best match it, from this listing's documents and from General together. It doesn't read every document in full each time. That's why one clear heading per topic matters more than how long the document is. It's also why an outdated paragraph can still be picked up and quoted until you remove or pause it (see **Good Habits**).

### Example listing document

Here's what a good listing document looks like. Save it as a DOCX or TXT file named after the listing, for example `Ocean Villa – guest info.docx`.

```text
OCEAN VILLA – GUEST INFORMATION

About the villa
3 bedrooms, each with its own bathroom. Sleeps 6 adults.
Private 10 m pool, open 7 am – 10 pm. No lifeguard; children must be supervised.
Fully equipped kitchen. Daily housekeeping 9 am – 12 pm.

Check-in and check-out
Check-in from 2 pm, check-out by 11 am.
Early check-in from 10 am: USD 50, only if the villa is free the night before.
Late check-out until 4 pm: USD 60, confirm with the team the day before.

Events and weddings
Weddings and private events are allowed for up to 60 guests.
Event fee: USD 500 for up to 30 guests, USD 900 for 31–60 guests.
Refundable security deposit: USD 300, paid before the event.
Music must stop by 10 pm.

Breakfast and extras
Breakfast: USD 12 per person, served 7:30 – 10 am. Order by 8 pm the night before.
Airport pickup: USD 35 per car (up to 4 guests).

House rules
No smoking indoors. Pets not allowed. Quiet hours 10 pm – 7 am.
```

Notice how each topic has its own heading, and every price says exactly what it covers.

⚠️ **Important:** Don't put door codes or Wi-Fi passwords in documents. Add them to the listing's guidebook instead, in the Wi-Fi and access code fields. AI Co-Host only shares those with guests who have a confirmed, paid stay, from the day before check-in.

### If several listings share the same building or facts

AI Co-Host automatically uses the documents of the listing the conversation is linked to, for example through the guest's booking or inquiry, plus General. If a guest asks by name about one of your other listings, AI Co-Host can look up that listing's details and documents to answer (never door codes or Wi-Fi). So keep every listing's documents accurate, not only the ones guests book most.

If three villas share one complex, upload the same document on **each** listing guests can book, including any whole-complex listing. Uploading one document on several listings is fine. What to avoid is uploading the same document on General **and** on listings (see **Good Habits**).

---

## Step 4: Add a General Document for Shared Facts

Facts that are the same for every listing go in **one** document on **General**:

- Getting around, airport transfers, transport
- Safety tips and emergency contacts
- Promotions and offers that apply everywhere
- Company-wide policies

**Add a short overview for guests who haven't picked a listing yet.** In some chats, especially on WhatsApp, a guest asks a question before saying which listing they mean. In that case AI Co-Host only has your General document. Add a few lines there such as "Ocean Villa and Garden Villa both host weddings. Ask which one the guest is interested in."

### Example General document

```text
OCEAN STAYS – INFORMATION FOR ALL VILLAS

Our villas
We have two villas in Seminyak:
- Ocean Villa: 3 bedrooms, sleeps 6, private pool, hosts weddings up to 60 guests.
- Garden Villa: 2 bedrooms, sleeps 4, shared garden, no events.
If a guest hasn't said which villa they mean, ask before giving villa-specific details.

Getting here
The airport is about 40 minutes away by car.
We can arrange airport pickup for every villa (see each villa's price).
Taxis: use Grab or Bluebird. Avoid unmarked taxis at the airport exit.

Safety and emergencies
Emergency number: 112. Ambulance: 118.
Nearest hospital: Siloam Hospital, 15 minutes by car, open 24 hours.
Our team is on call 24/7 on WhatsApp for urgent problems.

Current promotions
Stay 7 nights or more and get 10% off. Valid until 31 March.

Policies for all villas
Payment: full payment 14 days before arrival.
Cancellation: free up to 30 days before arrival; 50% after that.
```

💡 **Tip:** AI Co-Host keeps quoting a promotion for as long as it's in a document, even after its end date. When an offer ends, update the document, or pause it (see **Good Habits**), on the day it ends.

---

## Step 5: Add Your Rules

Rules tell AI Co-Host how to write and what it may or may not do: tone, style, pricing approvals and when to pass a question to your team.

By default, AI Co-Host writes as you ("I"). To make it write as your team ("we"), go to **AI Co-Host → AI Co-Host voice** and change **Speak as** to **Us (we)**. It keeps replies to one or two sentences. Your own style rules always take priority, so only write rules for what you want done differently.

1. Open the **General** card if the rule should apply to every listing. Open a listing's card if it applies to that listing only.
2. Click the **Rules** tab, then **Add topic**.

![The Rules tab of a listing, with the Add topic button in the top right](/screenshots/organise-ai-co-host-knowledge/rules-tab-add-topic.png)

3. In **New topic**, give the rule a short name in **Topic**, for example "Writing style" or "Prices".
4. Under **How should AI Co-Host handle this?**, choose:
   - **Respond**: AI Co-Host answers on its own, using your knowledge.
   - **Alert**: AI Co-Host can answer briefly, and the conversation also comes to you.
   - **Never**: AI Co-Host doesn't answer and hands the guest to your team.
5. Click **Save**.

![The New topic panel with the Topic name, the Respond, Alert and Never options, and Save](/screenshots/organise-ai-co-host-knowledge/new-topic-drawer.png)

6. Back in the list, click the topic's name and write your instructions in **Guidance — how AI Co-Host should behave**, in plain sentences. Click **Update rule**.

In the rules list, these choices show as **Answers freely** (Respond), **Answers & alerts you** (Alert) and **Never**. Alert does not hold the reply. If your knowledge covers the question, AI Co-Host answers briefly and flags the conversation to you at the same time. If you want AI Co-Host to say nothing until you've replied, use Never. Click a rule's setting to change it at any time. Use the switch on the right to turn a rule off without losing it.

**Keep each rule short.** AI Co-Host reads only the first **4,000 characters** of a rule. A counter appears as you get close, and you can't save a rule that's over the limit. You can add as many rules as you need, and all of them apply, so split long instructions into several focused rules. For example:

- One rule for writing style
- One rule for tone and persona
- One rule for prices and approvals
- One rule for when to hand a question to your team

**General rules and listing rules both apply.** In a conversation about Ocean Villa, AI Co-Host follows every General rule and every Ocean Villa rule together. If a General rule and a listing rule on the same topic disagree, there's no automatic winner, and replies can go either way. So don't create the same topic twice. Keep the rule on General, and for a listing that's different, add a separate listing rule that says so plainly, for example a topic "Pets – Garden Villa" with "At Garden Villa only, small dogs are welcome for USD 20 per night."

**Saved reply.** A rule set to **Respond** can also have a **Saved reply (sent verbatim, optional)**. When the rule applies, AI Co-Host sends that text word for word instead of writing its own. Use it when the exact wording matters, such as a fixed "no" to a request you never allow. To add one, save the topic first, then click its name in the rules list. The New topic panel doesn't have this field. A saved reply is ignored on rules set to Alert or Never. For those, put the wording you want in the guidance instead.

❌ Don't paste a whole manual into a rule. Facts belong in your documents (Steps 3 and 4).

### See the difference a style rule makes

These are real answers from the **Test** tab to the same question: "Hi! What time can we check in?"

| Writing style rule | AI Co-Host's reply |
| --- | --- |
| **None** | Check-in at Bondi Beach Apartment is from 3:00 PM. |
| **Friendly:** Start every reply with "Hey there!" Sound warm and cheerful. Use one emoji. End with "Team Coastline". | Hey there! Check-in at Bondi Beach Apartment is 15:00. 🌊 Team Coastline |
| **Formal:** Start every reply with "Dear guest,". Be formal and polite. No emojis. End with "Kind regards, Coastline Stays". | Dear guest, Check-in at Bondi Beach Apartment is from 15:00. Kind regards, Coastline Stays |

Be exact about how a reply should start, how it should sound, and how it should end. To build this rule from your own past messages, see [Make AI Co-Host Sound Like You](/platform-guides/make-ai-co-host-sound-like-you/).

### Example rules you can copy

Change the details to match your business. Each one is a separate rule.

**Topic: Writing style** · set to **Respond**

```text
Keep replies short: 2–4 sentences unless the guest asks for detail.
Answer the question first, then add anything useful.
Use the guest's first name once, at the start.
Use simple English. No emojis, no exclamation marks in a row.
Reply in the language the guest writes in.
```

**Topic: Tone and persona** · set to **Respond**

```text
You are the guest team at Ocean Stays. Sound warm, calm and helpful,
like a friendly hotel front desk. Say "we" for the team.
Never argue with a guest. If they are upset, apologise once and focus on the fix.
```

**Topic: Prices and discounts** · set to **Alert**

```text
Only quote prices that are written in our documents.
Never offer a discount, free night, upgrade or refund yourself.
If a guest asks for a lower price, say the team will check and reply shortly.
```

**Topic: Hand to the team** · set to **Never**

```text
Hand the conversation to the team for: refunds and cancellations,
damage or breakages, safety or medical issues, complaints about staff,
and any request to change booking dates.
```

**Topic: Pets** · set to **Respond**

```text
Pets are not allowed at any of our villas, no exceptions. If a guest asks to bring a pet,
say politely that we can't accommodate pets. Don't offer to check with the team.
```

💡 **Tip:** AI Co-Host treats "not allowed" in your listing settings as the answer and tells the guest politely. If your rules, guidebook or documents say something different, what you wrote wins over the listing setting. So keep them consistent:

- For a firm no, untick **Pets allowed** (and the other house rules) in the listing's details. If you want the wording controlled, add a rule that says what to tell the guest, for example "If a guest asks to bring a pet, say politely that pets aren't allowed at any of our villas. Don't offer to check with the team."
- If the real policy is "usually no, but we sometimes allow it", say that in a rule: "Tell the guest pets aren't usually allowed and that the team will confirm." Set the rule to **Alert** so the conversation comes to you. Otherwise AI Co-Host will simply say no.

💡 **Tip:** Choose the setting to match how much you trust AI Co-Host on that topic. **Respond** means it replies on its own. **Alert** means the conversation also comes to you. **Never** means AI Co-Host doesn't answer and hands the guest straight to your team.

---

## Step 6: Test Before Guests See It

1. Open a listing's card and click the **Test** tab. It unlocks once at least one document or note shows **Ready**.
2. Pick the guest's stage (**Inquiry**, **Before stay**, **During stay** or **After stay**) and, if you like, a real **Reservation**.
3. Type a question the way a guest would and click **Send**, for example "Are there extra charges for a wedding?"
4. Check the answer and the **Sources** it used.
5. If it's wrong or missing, fix the document or rule, then ask again.

Rule changes can take up to a minute to show in Test. If an answer hasn't changed straight away, wait a moment and ask again. Real guest conversations pick up rule changes on their next message.

To correct a Test answer, click **Fix this**, type the right answer the way you'd text a guest, and click **Teach it**. It's saved as a quick note on the listing the Test tab is set to, or on General if none is selected. You can edit or pause it later on the Knowledge tab. Good and Fix this feedback in Test is saved, but nothing is sent to guests.

![The Test tab: pick the guest's stage (Inquiry, Before stay, During stay, After stay), optionally a reservation, then type a question like a guest would](/screenshots/organise-ai-co-host-knowledge/test-tab-practice.png)

Nothing in the Test tab is sent to real guests.

Once the answers look right, choose how AI Co-Host replies to real guests in **Messages → Settings → Autopilot**: **Off**, **Suggestion** (it drafts, you send) or **On** (it replies on its own). We suggest starting with **Suggestion**.

---

## Good Habits

- **Keep each fact in one place.** If a rule and a document disagree, the rule wins. If a listing document and the General document disagree, the listing document wins. Between two entries for the same place, the more recently updated one wins. Even so, duplicates are how outdated answers creep in, so fix the old copy rather than relying on these.

- **Upload each document once per place it belongs.** The same document on several listings that share facts is fine. The same document on General and on every listing doesn't help, and gives you more copies to update.

- **Pause what's out of date.** Every source on a Knowledge tab has a switch on the right.
  - Turn it off and the source shows **Paused**. AI Co-Host stops using it straight away, and the content is kept so you can turn it back on later.
  - The bin icon deletes the source immediately, with no confirmation.

  Pause rather than delete when you're not sure.

- **When SympleHost offers to pause an older note, usually say yes.** After you save a quick note, or save an edit to one, SympleHost checks for older notes that seem to say the same thing and offers **Pause older note** or **Keep both**. Choose Pause unless both are still true. The check only compares quick notes with each other. It doesn't run for uploaded documents, sources SympleHost adds for you, or notes taught from the Test tab, so pause those old versions yourself.

- **Check the sources you didn't add.** The Knowledge tab also lists sources SympleHost adds for you:
  - your listing details;
  - the guidebook;
  - text imported from booking sites;
  - documents attached to the listing elsewhere in SympleHost;
  - lessons saved with **Fix this** in conversations.

  These are often where outdated answers come from. Read them once, and pause any that are wrong. Basic listing settings are always read straight from the listing, even if you pause its source: check-in and check-out times, house rules (pets, smoking, parties, children) and amenities. To change those, edit the listing itself.

- **Clean up after reorganising.** Once your new documents are in, pause or remove the old uploads they replace. To pause a rule, turn off its switch in the rules list. To change one, click the pencil. To remove one for good, click the bin. A rule created by the **Train AI Co-Host** chat can be turned off with **Revert**, under "Saved from Train AI Co-Host". A turned-off rule shows crossed out.

---

## Troubleshooting

### AI Co-Host ignores how I asked it to write

Your instructions are probably inside a document. Move them into **Rules**. Documents are only used as facts.

### Part of a long rule isn't followed

AI Co-Host reads only the first 4,000 characters of a rule. Split it into several shorter rules.

### AI Co-Host answers for one villa but not another

The document is only on one listing. Upload it on every listing it applies to.

### AI Co-Host says it will check with the team for a question my document answers

The guest may not have said which listing they mean, so AI Co-Host only had General. Add a short line about that topic to your General document.

### AI Co-Host still gives an old answer after I uploaded a new document

The old document, or an older note, is still switched on, and AI Co-Host may pick it up. Open the listing's Knowledge tab, and General's too, then pause or remove the old source.

### A General rule and a listing rule seem to fight each other

Both apply in that listing's conversations, and neither automatically wins. Keep one topic in one place: put the shared rule on General, and make the listing's exception its own topic that says "At [listing] only…".

---

**Next step:** [Step 3 — Set up scheduled messages](/platform-guides/set-up-automated-messages/) · [Back to the complete guide](/platform-guides/get-started-with-messages-ai-and-automation/)

---

## Related Articles

- [Make AI Co-Host Sound Like You](/platform-guides/make-ai-co-host-sound-like-you/)
- [Set Up AI Co-Host for Guest Questions](/platform-guides/set-up-ai-co-host-for-guest-questions/)
- [How to Set Up a Guidebook for Your Guests](/platform-guides/set-up-guidebooks/)
- [Autopilot, Automated Messages, and AI Co-Host: What Each One Does](/platform-guides/setting-up-autopilot/)
- [Using Messages: the unified guest inbox](/platform-guides/inbox-communicate-with-guests/)

## Watch the Whole Setup

All seven parts in one video, about 9 minutes, with sound.

<video controls preload="none" poster="/uploads/ai-co-host-videos/ai-co-host-full-guide.png" style="width:100%;border-radius:8px;">
  <source src="/videos/ai-co-host-full-guide.mp4" type="video/mp4" />
</video>

### Watch One Part at a Time

Each part is about 1 to 2 minutes.

**Part 1: The Knowledge Base**

<video controls preload="none" poster="/uploads/ai-co-host-videos/ai-co-host-1-knowledge-base.png" style="width:100%;border-radius:8px;">
  <source src="/videos/ai-co-host-1-knowledge-base.mp4" type="video/mp4" />
</video>

**Part 2: The rules**

<video controls preload="none" poster="/uploads/ai-co-host-videos/ai-co-host-2-rules.png" style="width:100%;border-radius:8px;">
  <source src="/videos/ai-co-host-2-rules.mp4" type="video/mp4" />
</video>

**Part 3: Its voice**

<video controls preload="none" poster="/uploads/ai-co-host-videos/ai-co-host-3-voice.png" style="width:100%;border-radius:8px;">
  <source src="/videos/ai-co-host-3-voice.mp4" type="video/mp4" />
</video>

**Part 4: WhatsApp, Instagram and Facebook**

<video controls preload="none" poster="/uploads/ai-co-host-videos/ai-co-host-4-guest-channels.png" style="width:100%;border-radius:8px;">
  <source src="/videos/ai-co-host-4-guest-channels.mp4" type="video/mp4" />
</video>

**Part 5: Check its suggestions**

<video controls preload="none" poster="/uploads/ai-co-host-videos/ai-co-host-5-suggestions.png" style="width:100%;border-radius:8px;">
  <source src="/videos/ai-co-host-5-suggestions.mp4" type="video/mp4" />
</video>

**Part 6: Keep training it**

<video controls preload="none" poster="/uploads/ai-co-host-videos/ai-co-host-6-keep-training.png" style="width:100%;border-radius:8px;">
  <source src="/videos/ai-co-host-6-keep-training.mp4" type="video/mp4" />
</video>

**Part 7: Scheduled messages**

<video controls preload="none" poster="/uploads/ai-co-host-videos/ai-co-host-7-scheduled-messages.png" style="width:100%;border-radius:8px;">
  <source src="/videos/ai-co-host-7-scheduled-messages.mp4" type="video/mp4" />
</video>
