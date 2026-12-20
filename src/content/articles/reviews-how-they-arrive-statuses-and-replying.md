---
title: "Reviews: How Reviews Arrive, Statuses and Replying"
description: How guest reviews reach SympleHost, what each review status means, where and until when you can reply, and what the reply fields mean for Partner API users.
category: platform-guides
section: Messaging & guest communication
sectionOrder: 11
tags:
  - Reviews
  - Airbnb
  - Booking.com
  - Partner API
date: '2026-12-19'
draft: false
---

## How a Review Reaches SympleHost

Reviews from your connected channels (Airbnb, Booking.com, Vrbo and Expedia) arrive through the channel manager and appear under **Reviews**. Use the **Channels** tab to see only those. Reviews left on your own direct-booking website are under **Direct**.

### Airbnb Reviews Are Double-Blind

Airbnb uses a double-blind review period. The guest's review of you stays hidden until one of two things happens:

- you review the guest, or
- Airbnb's 14-day review period after checkout ends.

Until then, nobody can read the guest's review, so it does not appear in your list of reviews yet. Instead, the guest appears under **Guests waiting for your review**, with the number of days you have left.

- Click **Review guest** to write your review. SympleHost sends it to Airbnb, and Airbnb then publishes both reviews.
- The guest's review text reaches SympleHost on the next update from Airbnb, not at the moment you submit. A short wait is normal.
- If you already reviewed the guest on Airbnb, click **Done on Airbnb** to clear them from the list.

💡 **Tip:** If a guest tells you they left a review and you can't see it yet, check **Guests waiting for your review**. In most cases, the review is still in Airbnb's double-blind period.

---

## What Each Status Means

Every review has a status. Some statuses come from the channel, and others are set by a person.

| Status | What it means | Who sets it |
|---|---|---|
| **Pending** | The channel is holding the review double-blind. Nobody can read it yet. | The channel, automatically |
| **Published** | The review is live on the channel. This is what guests see. | The channel, automatically |
| **Hidden** | The channel has the review but is not showing it, including a review the channel later took down. | The channel, automatically |
| Approved, Rejected, Spam, Disputed | A moderation decision about the review. | A person, or the direct-booking review flow |

- **Channel statuses follow the channel in both directions.** SympleHost updates them from what the channel last reported. A published review that the channel stops showing goes back to **Hidden**.
- **Moderation statuses are never changed by channel updates.** Once a person sets one, it stays until a person changes it.
- **Your direct-booking website shows only reviews that count.** A review appears there only when it is published or approved, and is not hidden or removed.

### Reviews Removed by the Channel

Channels don't tell SympleHost when they remove a review. If a channel has taken a review down, open it and choose **Mark as…** → **Removed on {channel}**, for example **Removed on Airbnb**.

- This only changes SympleHost. The channel is not contacted.
- The review stays in your list so you can undo the mark.
- It no longer counts in your rating, your response rate or your website, and it can't be replied to.

---

## Replying to a Review

Open the review in **Reviews**, or find it in the **Needs reply** tab, and click **Respond**. Your reply is sent to the channel through the channel manager.

One of three things happens:

- **The reply is published.** The channel accepted it, and guests can read it on the channel.
- **The channel rejects the reply.** You see the error, and nothing is saved, so you can try again.
- **The reply window has closed.** The review shows **Replies aren’t available for this review**. It stays in SympleHost for visibility only.

### A Published Reply Can Only Be Edited on the Channel

Channels don't offer a way to change a reply once it is posted. When your reply is live, SympleHost shows **This reply is published on the channel**, and you can't edit or delete it from SympleHost. To change it, edit it on the channel directly.

### A Reply That Never Reached the Channel

Sometimes a reply is saved in SympleHost but never reached the channel, for example a reply added through the Partner API after the reply window closed, or an edited reply that the channel rejected when you sent it again. The guest can't see it.

- While the channel still accepts replies, the review shows **Not delivered yet — edit and send**. Edit the reply and send it to post it to the channel.
- If the reply window has closed, the review shows **Not delivered — the reply window is closed**. The reply stays in SympleHost only.

### If You Replied on the Channel Directly

If you replied on Airbnb or another channel and the reply doesn't show in SympleHost, open the review and choose **Mark as…** → **Responded on {channel}**.

- SympleHost then never offers a second reply to that review.
- For a few minutes after you mark it, SympleHost looks for your reply text on the channel and shows it if found. A later review update can also bring it in.

---

## How Long You Can Reply

How long a review stays open for a reply depends on the channel.

- **Airbnb:** An unanswered Airbnb review stays open for a reply. This includes after the 30-day reply date the channel manager reports, because Airbnb still accepts the reply.
- **Other channels:** You can reply until the channel's deadline. SympleHost shows it as **Reply by {date}**, or as **{time} to reply** in the list. After the deadline, the review shows **Reply window closed**.

Once a review has a reply that reached the channel, whether you sent it from SympleHost or on the channel, it can't take another one.

---

## For Partner API Users

If you connect a system to SympleHost through the Partner API, reviews are available through these endpoints:

- `GET /api/v1/partner/reviews` lists reviews (scope `reviews:read`)
- `GET /api/v1/partner/reviews/{id}` returns one review (scope `reviews:read`)
- `POST /api/v1/partner/reviews/{id}/respond` sends a reply (scope `reviews:write`)

Reviews held in Airbnb's double-blind period are not returned, because they have no text yet.

### Reply Fields

| Field | What it means |
|---|---|
| `status` | The review status from the table above: `pending`, `published`, `hidden`, or a moderation status. |
| `can_reply` | `true` when a first reply would be accepted now. `false` once the review has a reply, is marked removed, or its reply window has closed. |
| `reply_status` | What happened to the stored reply. `published`: it reached the channel. `not_deliverable`: it is stored in SympleHost only, because the reply window was closed or the channel already showed a reply. `failed`: the channel rejected it, and `host_response` is absent. `pending`: it was sent, but the outcome was not recorded. `null`: no delivery to a channel was attempted, for example on a direct review. |
| `reply_error` | The channel's reason when a reply was not delivered. |
| `ota_is_replied` | `true` when the channel shows a host reply, even if its text was never synced to SympleHost. |
| `responded_on_channel` | `true` when the host marked the review as **Responded on {channel}**. |
| `removed_on_channel` | `true` when the host marked the review as **Removed on {channel}**. The review stays in the feed, so your system can drop it. |

### Responses from `respond`

| Result | What it means |
|---|---|
| `200` with `meta.delivery: sent` | The reply was posted to the channel. |
| `200` with `meta.delivery: recorded` | The reply was stored in SympleHost only. For a channel review, `reply_status` is then `not_deliverable`, for example because the reply window has closed. |
| `409` with code `reply_already_published` | A reply is already live on the channel. Nothing was changed. Edit it on the channel. |
| `422` with code `channel_rejected` | The channel refused the reply, and `meta.delivery` is `failed`. Nothing was saved, so you can retry. |

For API keys, scopes and request signing, see the [developer page](/developers/) and the [Partner API reference](/platform-guides/symplehost-partner-api-reference/).

---

## Why Some Reviews Say "Guest"

Airbnb doesn't send the reviewer's name with a review. SympleHost takes the name from the matching reservation instead.

If a review arrives before its reservation has been imported or matched, it shows **Guest** as the reviewer. When a later update links the review to its booking, the real name fills in automatically. A real name is never replaced with **Guest**.

---

## Key Takeaways

- Airbnb reviews are double-blind: review the guest from **Guests waiting for your review** to reveal the guest's review sooner
- **Pending**, **Published** and **Hidden** follow the channel automatically, while moderation statuses are set by a person
- A published reply can only be edited on the channel, not in SympleHost
- Airbnb reviews stay open for a reply, while other channels close at their deadline
- Use **Mark as…** when a channel removed a review or you replied on the channel directly

---

## Related Articles

- [Why Airbnb Shows the Listing Owner's Name on Replies Sent from SympleHost](/platform-guides/airbnb-replies-show-listing-owner-name/)
- [Integrations, Channels, Reviews & Troubleshooting FAQs](/platform-guides/faqs-integrations-and-troubleshooting/)
- [Turn Guest Reviews Into Bookings: A Vacation Rental Host's Guide](/articles/guest-reviews-to-bookings/)
- [Video: Customers and Reviews](/videos/customers-and-reviews/)
