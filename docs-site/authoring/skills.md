# Authoring a skill

::: tip
This is the live version of [`docs/authoring-skills.md`](https://github.com/agntspace/agntspace-community/blob/main/docs/authoring-skills.md) in the community repo. Content is synced between the two; either source is authoritative.
:::

A **skill** is the highest-leverage, lowest-barrier contribution to AgntSpace. It's a Markdown file with YAML frontmatter that teaches the agent to do something new — no Python, no compiled code.

## Minimum viable skill

```markdown
---
name: meeting-notes
title: "Meeting Notes"
description: "Extract decisions, action items, and open questions from meeting transcripts."
category: work
status: active
priority: 5
triggers:
  - "meeting notes"
  - "summarise this meeting"
  - "what did we decide"
  - "action items from"
tools_granted:
  - search_vault
  - save_draft
---

## Instructions

When the user shares a meeting transcript or asks about one, extract three sections:

### Decisions
Only items explicitly agreed on. Who decided, what, and by when.

### Action items
Format: `[Owner] — [Action] — [Due: date or "TBD"]`. Never assign an owner who wasn't present.

### Open questions
Anything raised and not resolved. Don't invent these.

## Rules

- Never fabricate names. If the transcript doesn't say who is speaking, write `[unknown]`.
- Never invent action items to make the summary feel more complete.
- If the transcript is below 100 words, ask the user to share more — don't fill gaps.
```

## Frontmatter reference

| Field | Required | Purpose |
|---|---|---|
| `name` | yes | Slug. Must match registry `id`. |
| `title` | yes | Human-readable. |
| `description` | yes | One sentence. |
| `category` | yes | `core`, `creative`, `work`, `private`. |
| `status` | yes | `active` for published skills. |
| `triggers` | yes | Phrases that activate the skill. |
| `priority` | no | 0–10, default 5. |
| `tools_granted` | no | Tools the skill expects. Narrower = more reliable on small models. |
| `depends_on` | no | Other skills to load together. |
| `model_tier` | no | `fast` / `capable` / `reasoning`. |
| `examples` | no | Few-shot `[{input, output}]`. |
| `output_format` | no | Expected response shape. |

## What makes a good skill

- **Sharp scope** — one thing done well beats many things done half-heartedly.
- **Honest triggers** — match what users say, not what you wish they said.
- **Refusal behaviour** — if the skill can't do the thing, say so.
- **Language neutrality** — don't hardcode English assumptions.

## Submission

See the [full checklist in the community repo](https://github.com/agntspace/agntspace-community/blob/main/docs/authoring-skills.md#submission-checklist). Open a PR adding one entry to `registry/skills-index.json`.
