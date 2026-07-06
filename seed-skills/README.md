# Seed skills

These are two reference skills that ship alongside the community scaffolding. Each is a complete, publishable skill — frontmatter, body, config (where relevant), README, and licence. Copy them as templates for your own skills.

## What's here

### [`meeting-notes/`](./meeting-notes/)

Extracts decisions, action items, and open questions from meeting transcripts. Enforces anti-fabrication guarantees (never invents owners or deadlines). Demonstrates:

- A `work` category skill with a tight scope
- `tools_granted` to restrict the agent to the skills this behaviour needs
- A `config/format.yaml` that exposes tunable knobs without code changes
- Multi-language via `output_policy: source`
- Realistic few-shot examples in the SKILL.md body

### [`reading-digest/`](./reading-digest/)

Condenses articles, papers, and long posts into structured digests. Enforces groundedness — every claim must be present in the source. Demonstrates:

- A `creative` category skill
- No config — simple skills don't need one
- Explicit refusal patterns ("if you can't reduce it to one line, you haven't understood it")
- Emphasis on specificity over generality in the output

## Using these as templates

If you're authoring your own skill:

1. Copy one of the directories that most resembles your use case
2. Rename the folder and update the `name` in SKILL.md frontmatter
3. Rewrite the Instructions, Rules, Examples, and Tone sections
4. Update the README
5. Push to your own GitHub repo
6. Open a PR to [agntspace-community](https://github.com/agntspace/agntspace-community) adding one entry to `registry/skills-index.json`

See [authoring-skills.md](../docs/authoring-skills.md) for the full author guide.

## Licence

Both seed skills are MIT. You can use them as-is, fork them, or lift patterns from them for your own skills under any SPDX-compatible licence.
