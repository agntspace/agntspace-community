# Authoring a community skill

A **skill** is the highest-leverage, lowest-barrier contribution you can make to AgntSpace. It's a Markdown file with YAML frontmatter that teaches the agent to do something new — no Python, no compiled code.

If you can write clear instructions and a few examples, you can publish a skill.

## What a skill is

A skill has three parts:

1. **Frontmatter** — metadata the agent uses to decide when to activate the skill
2. **Body** — Markdown instructions the agent reads when the skill is active
3. **Config** (optional) — YAML files the skill's instructions reference, loaded by the agent at runtime

Skills are injected into the agent's system prompt at full fidelity when their triggers fire. The agent doesn't summarise; it reads what you wrote.

## The minimum viable skill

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

Only include items that were explicitly agreed on. Who decided, what, and by when.

### Action items

Use the format: `[Owner] — [Action] — [Due: date or "TBD"]`. Never assign an owner who wasn't present.

### Open questions

Anything raised and not resolved. Don't invent these; pull them from the transcript.

## Rules

- Never fabricate names. If the transcript doesn't say who is speaking, write `[unknown]`.
- Never invent action items to make the summary feel more complete.
- If the transcript is below 100 words, ask the user to share more — don't fill gaps.
```

That's the whole skill. Drop it in a GitHub repo and you can submit it.

## Frontmatter reference

| Field | Required | Purpose |
|---|---|---|
| `name` | yes | Slug. Lowercase, hyphens. Must match the registry `id`. |
| `title` | yes | Human-readable name. |
| `description` | yes | One sentence. What the skill teaches the agent. |
| `category` | yes | `core` (domain-neutral), `creative` (generative), `work` (productivity), `private` (user-only, not usually published). |
| `status` | yes | `active` (loaded), `pending` (draft not loaded), `disabled` (not loaded). Published skills are always `active`. |
| `triggers` | yes | List of phrases. When a user message matches any trigger, the skill activates. Use natural phrasing, not regex. |
| `priority` | no | 0–10. Higher priority skills appear earlier in the system prompt. Default 5. |
| `tools_granted` | no | List of tool names the skill expects to use. The agent is restricted to these when the skill is active — a narrower, more reliable tool set means better output on small models. |
| `depends_on` | no | List of other skill names this skill builds on. Loaded together. |
| `model_tier` | no | `fast`, `capable`, or `reasoning`. Forces a specific tier when the skill runs. Default is the agent's active tier. |
| `examples` | no | Few-shot examples as `[{input: "...", output: "..."}]`. Rendered as an `### Examples` section in the system prompt. |
| `output_format` | no | Markdown block describing the expected shape of the agent's response. Rendered as `### Expected Output Format`. |

## Body structure

There's no strict template, but experienced skill authors converge on these sections:

- `## Instructions` — what to do, step by step
- `## Rules` — hard constraints, non-negotiables
- `## Examples` — if you didn't use the frontmatter `examples` field
- `## Tone` — how to phrase the reply

Keep each section tight. A skill that runs to 500 words is fine; one that runs to 3000 words wastes context and degrades every turn the skill is active.

## Config files

If your skill has tunable knobs, put them in `config/*.yaml` next to `SKILL.md`:

```
my-skill/
├── SKILL.md
└── config/
    └── thresholds.yaml
```

Reference them in your instructions:

```markdown
## Instructions

Apply the minimum word count from `config/thresholds.yaml` (`min_words_per_source`) before summarising.
```

The agent reads the YAML at runtime via `SkillLoader.get_skill_config(name, section)`. Keep config flat and well-commented.

## What makes a good community skill

**Sharp scope.** Skills that try to do everything do nothing well. A meeting-notes skill is better than a productivity skill.

**Honest triggers.** Triggers should match what users actually say, not what you wish they said. Test with 5 sample prompts.

**Refusal behaviour.** If your skill can't do the thing, say so. Never fabricate data, never invent entities, never produce output that looks grounded when it isn't.

**Language neutrality.** AgntSpace supports any language. Don't hardcode English assumptions into your instructions. Proper nouns stay in source language; structural frontmatter keys (and tool names) stay ASCII.

**Trust the agent.** Don't repeat what the agent already knows (`be polite`, `give accurate answers`). Add what it doesn't know (`our team's deadline format is YYYY-W##`).

## Submission checklist

Before opening a PR to `registry/skills-index.json`:

- [ ] Skill has its own public GitHub repo (can be a dedicated repo or a subdirectory of a larger one)
- [ ] Frontmatter validates — all required fields present, `name` matches the registry `id`
- [ ] I've tested with at least 3 sample prompts from the `triggers` list
- [ ] I've tested both cloud (Anthropic or OpenAI) and local (Ollama) if my skill will be used in both
- [ ] The skill respects the contract — it doesn't instruct the agent to bypass permission checks
- [ ] A brief README in my repo explains what the skill does and how to use it
- [ ] SPDX `license` chosen (MIT, Apache-2.0, and CC-BY-4.0 are common)

## Review criteria

Skill submissions are reviewed once, for the first version. Updates ship by version bump without re-review.

Reviewers check:

1. **Safety** — the skill doesn't tell the agent to fabricate, ignore contract actions, or leak data
2. **Quality floor** — instructions are clear, not full of placeholders
3. **Fit** — the category and triggers make sense for what the skill does
4. **Honesty** — the description matches what the skill actually does

We don't judge taste. A skill that's useful to 50 users but irrelevant to most is still welcome.

## After your skill is merged

- Your registry entry links to your own repo. Bumping the version tag in your repo ships an update to every user on next refresh.
- Issues and feature requests go to your repo, not ours.
- If you abandon the skill, open a PR setting `deprecated: true` so users stop installing it. We won't force-delete; existing installs keep working.
