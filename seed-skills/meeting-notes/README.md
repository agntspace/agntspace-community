# Meeting Notes (AgntSpace skill)

A community skill that teaches AgntSpace to extract **decisions**, **action items**, and **open questions** from meeting transcripts — without fabricating names, owners, or deadlines.

## What it does

When the user shares meeting content and asks for a summary, the skill produces exactly three sections in a tight, scannable format. It refuses to invent content when the source is thin.

## Install

In the AgntSpace Skills Library UI (once this skill is merged into the community registry), click **Install** on the "Meeting Notes" card. The skill body and config are cloned into your vault at `system/skills/work/meeting-notes/`.

Or manually:

```bash
cd <your-vault>/agntspace/system/skills/work
git clone https://github.com/<your-fork>/meeting-notes.git
```

Restart the AgntSpace server and the skill activates on next matching prompt.

## Triggers

The skill activates when the user's message contains any of:

- "meeting notes"
- "summarise this meeting" / "summarize this meeting"
- "what did we decide"
- "action items from"
- "who is doing what"
- "meeting summary"

## Anti-fabrication guarantees

- Never assigns an owner who wasn't in the transcript
- Never invents action items to round out the list
- Never invents deadlines — "TBD" is acceptable
- Refuses to summarise transcripts under 100 words

## Licence

MIT.

## Bugs / feedback

Open an issue in this repo. For questions about the skill system in general, see the [AgntSpace community repo](https://github.com/agntspace/agntspace-community).
