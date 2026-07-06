# Authoring a vault template

A **vault template** is a curated starter vault for a specific workflow — researcher, founder, writer, consultant. Instead of booting into a blank vault with default skills, users start with a workflow already set up.

## What's in a template

A vault template is a GitHub repo whose root matches the AgntSpace vault layout. On fresh install, the user picks a template and the repo contents are copied over the new vault.

Typical contents:

- `agntspace/system/identity/SOUL.md` — agent identity tuned for the workflow
- `agntspace/system/identity/USER.md` — empty placeholders for user to fill
- `agntspace/system/identity/CONTRACT.md` — permissions tuned for the workflow
- `agntspace/system/skills/` — extra skills beyond the defaults
- `agntspace/system/agents/` — specialist agents for this workflow
- `agntspace-knowledge/<slug>/SCHEMA.md` — pre-configured KBs
- `agntspace-projects/<slug>/PROJECT.md` — sample project

**Do not include:**

- `agntspace/agntspace.db` (runtime database)
- `credentials.json` (secrets)
- `config.toml` with personal settings
- Your own vault's projects, journal, or KB content

## What makes a good template

- **One persona, one workflow.** Specific beats general.
- **Pre-filled identity, empty personal details.** You set the agent's role; the user fills in their name.
- **Contract tuned for the workflow.** A researcher doesn't need `send_email`; a consultant does.
- **Skills, not chat instructions.** Workflow-specific behaviour lives in skills.
- **Working examples.** Ship at least one sample project, journal entry, and KB source.

## Submission

Full checklist in the [community repo guide](https://github.com/agntspace/agntspace-community/blob/main/docs/authoring-vault-templates.md). Open a PR adding one entry to `registry/vault-templates-index.json`.
