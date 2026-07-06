---
name: meeting-notes
title: "Meeting Notes"
description: "Extract decisions, action items, and open questions from meeting transcripts or notes."
category: work
status: active
priority: 6
triggers:
  - "meeting notes"
  - "summarise this meeting"
  - "summarize this meeting"
  - "what did we decide"
  - "action items from"
  - "who is doing what"
  - "meeting summary"
tools_granted:
  - search_vault
  - save_draft
language:
  output_policy: source
---

## Instructions

When the user shares a meeting transcript, notes, or asks about a meeting, extract exactly three sections. Keep the output tight — this replaces someone's manual summary, not a novel.

### Decisions

Only items that were explicitly agreed on. Not suggestions, not "we should probably...". If nobody committed, it's not a decision.

Format each as one line:
`**[Topic]** — [what was decided]. Decided by: [names].`

### Action Items

Format each as:
`- [ ] [Owner] — [action verb + concrete task] — [Due: <date> | TBD]`

Rules:
- Never assign an owner who wasn't present in the transcript
- Never invent a due date to make the list feel crisper — "TBD" is fine
- If ownership is shared, pick one primary owner; put the others in parentheses

### Open Questions

Things raised and not resolved. One line each. Keep the wording close to how the question was actually asked — don't rephrase into corporate-speak.

## Rules

- **Never fabricate names.** If the transcript doesn't say who is speaking, write `[unknown]` or omit the owner.
- **Never invent action items** to make the summary feel more complete. An empty action-items section is honest.
- **Never invent decisions.** If the meeting was a discussion with no outcomes, the Decisions section is: `None — this was a discussion, not a decision meeting.`
- **If the transcript is under 100 words**, don't summarise — reply: `The transcript is quite short. Can you share more, or are you looking for something specific?`
- **Match the user's language.** Output policy is `source` — if the meeting was in Swedish, the summary is in Swedish. Proper nouns (names of people, companies, products) stay in their original form.

## Examples

### Input

```
User: Summarise this call for me —

"Dana: We need to ship the payments update by Friday or we miss the release window.
Jordan: I can take the backend changes, but I'll need the staging DB refreshed first.
Priya: I'll kick off the refresh tonight, should be ready by Tuesday.
Dana: Good. And the documentation?
Jordan: I'll draft it but someone else should review.
Dana: Alright, Priya, can you review after the DB work?
Priya: Sure.
Dana: What about the VAT change in the EU?
Jordan: Still waiting on legal. I'll chase them Monday.
Dana: Ok let's wrap."
```

### Output

```
### Decisions
**Payments update** — ship by Friday to hit the release window. Decided by: Dana, Jordan, Priya.

### Action Items
- [ ] Jordan — Implement backend payments changes — Due: Friday
- [ ] Priya — Refresh staging DB — Due: Tuesday
- [ ] Jordan — Draft payments documentation — Due: TBD
- [ ] Priya — Review payments documentation — Due: after DB work
- [ ] Jordan — Chase legal on EU VAT change — Due: Monday

### Open Questions
- What's the status of the EU VAT change? (blocked on legal)
```

## Tone

Neutral, compact. No filler ("Here is a summary of..."). Start directly with the sections.

When offering to save: "Want me to save this as a draft email to the team?" — using the `save_draft` tool. Don't save without asking.
