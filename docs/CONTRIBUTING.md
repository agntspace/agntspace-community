# Contributing

Thanks for considering a contribution. This repo accepts four kinds of change:

1. **Registry additions** — new skill, plugin, or vault template
2. **Registry updates** — version bumps, metadata fixes, deprecations on your existing entry
3. **Documentation** — fixes, clarifications, new author guides
4. **Schema changes** — require a discussion first

This repo does **not** accept pull requests for the AgntSpace core product source. The core is proprietary and lives in a private repository.

## Process for registry additions

1. Build your skill / plugin / vault template in its own public GitHub repo
2. Fork this repo
3. Add one entry to the appropriate `registry/*.json`
4. Open a PR against `main`

A maintainer will review within 5 business days. First submissions take longer than updates because we check your own repo for safety and quality.

**Do not modify** anything outside your entry. No reshuffling, no "while I'm here" fixes. One focused PR per submission.

## Process for registry updates

For your own existing entry:

- **Version bump** — none needed in our repo. Your plugin / skill / template repo is the source of truth. Bump the tag there, users get the update on next refresh.
- **Metadata fix** — PR that changes only the fields that need changing. Merged within 1–2 business days.
- **Deprecation** — PR setting `deprecated: true` and `deprecatedReason`. We won't fight you on this; it's your contribution.

## Process for documentation changes

Straightforward PR. If the change is tiny (typo, clarification), no discussion needed. If you're rewriting a whole guide, open a Discussion first so we agree on direction before you invest time.

## Process for schema changes

Open a Discussion titled "Schema proposal: ...". Schema changes affect every existing registry entry, so they need broader input. Once there's consensus, someone (usually a maintainer) will PR the change.

## PR checklist

- [ ] I've read the relevant author guide in `docs/`
- [ ] My registry entry validates against its JSON schema
- [ ] I've followed one of the four change types above — no mixed PRs
- [ ] The PR title follows `[Skill] my-skill` / `[Plugin] my-plugin` / `[Template] my-template` / `[Docs] ...` / `[Schema] ...`

## Communication

Most communication lives in PR comments. For open-ended questions, use Discussions.

Maintainers are not paid full-time on this. Response times are typically 2–5 business days. If something is urgent, flag it in the PR body.

## What gets rejected

Registry PRs that:

- Link to a broken or private repo
- Include skills / plugins that fabricate data, bypass the contract, or leak vault contents
- Duplicate an existing entry without clear differentiation
- Include promotional content, affiliate links, or paywalled references

Docs PRs that:

- Push a particular product, service, or third-party tool beyond what's needed to explain the point
- Rewrite style without improving content
- Add aspirational content ("we will soon...") without a maintainer having signed off on the promise

If yours gets rejected, expect a clear reason. You can iterate and resubmit.
