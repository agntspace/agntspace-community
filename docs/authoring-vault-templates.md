# Authoring a vault template

A **vault template** is a curated starter vault for a specific workflow. It's the fastest way to get someone productive after install — instead of a blank vault with default skills, they boot into a setup tailored to what they actually want to do.

Examples: a researcher vault with pre-configured KBs for papers and a bibliography skill pack; a founder vault with customer-interview templates and fundraising tracking; a writer vault with journaling hooks and manuscript project structure.

## What's in a vault template

A vault template is a GitHub repository whose root matches the AgntSpace vault layout. On fresh install, the user picks a template from the registry and the repo contents are copied over the new vault.

Typical structure:

```
my-template/
├── README.md                          # what the template is for
├── agntspace/
│   ├── system/
│   │   ├── identity/
│   │   │   ├── SOUL.md                # pre-filled agent identity
│   │   │   ├── USER.md                # placeholder for user's own details
│   │   │   └── CONTRACT.md            # contract tuned for this workflow
│   │   ├── skills/
│   │   │   ├── core/                  # additional core skills for this workflow
│   │   │   └── work/                  # workflow-specific skills
│   │   └── agents/                    # specialist agents tuned for this workflow
│   └── memory/
│       └── summaries/
│           └── longterm.md            # optional seed narrative
├── agntspace-knowledge/
│   └── <slug>/
│       └── SCHEMA.md                  # pre-configured KBs
└── agntspace-projects/
    └── <slug>/
        └── PROJECT.md                 # sample project
```

**Do not include:**

- `agntspace/agntspace.db` — runtime database, per-vault
- `agntspace-inbox/` — user's drop zone
- User-specific data from your own vault

## What makes a good template

**One persona, one workflow.** A "researcher" template aimed at academic paper review is better than a "general productivity" template. People install templates because they recognise themselves in the description.

**Pre-filled identity, empty personal details.** SOUL.md should describe the agent's role for this workflow ("You are a research assistant specialising in systematic review..."). USER.md should be empty placeholders — the user fills in their own name, location, working style on first boot.

**Contract tuned for the workflow.** A researcher doesn't need `send_email`; a consultant does. Set the defaults to match. Anything risky should still default to `confirm`, never `allow`.

**Skills, not instructions.** If your workflow needs the agent to summarise papers in a specific format, write it as a skill, not as a chat message baked into the identity.

**Work examples.** Ship at least one sample project, one sample journal entry, one sample KB with a real (public) source — so the user can see what the filled-in vault will look like.

## Licence considerations

Everything you ship in the template must be licence-compatible with redistribution. That includes any sample KB content — if you ship PDFs, make sure they're yours or public domain.

Skills and agents you build into the template can use your own licence. The registry entry declares the licence for the template as a whole.

## Submission checklist

- [ ] Template lives in its own public GitHub repo
- [ ] README at the repo root explains the persona, what's pre-configured, and what the user needs to fill in
- [ ] I've tested a fresh install with this template end-to-end
- [ ] No personal data (names, projects, relationships, emails) from my real vault
- [ ] No large binaries — keep the repo under 50 MB so install is fast
- [ ] No `agntspace.db`, no `credentials.json`, no `config.toml` with secrets
- [ ] Licence chosen and declared
- [ ] `minAppVersion` set to the version I tested

## Review criteria

1. **No data leakage** — nothing from your personal vault
2. **No secrets** — no API keys, no credentials file
3. **Persona clarity** — one sentence in the description should tell a user whether this is for them
4. **First-boot experience** — a fresh install with this template should feel useful within 2 minutes, not 2 hours
