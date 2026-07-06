---
name: Submit a skill
about: Propose adding your skill to the community registry
title: "[Skill] "
labels: "skill-submission"
---

Open a pull request, not an issue — add one entry to [`registry/skills-index.json`](../../registry/skills-index.json).

**Before you open the PR, check:**

- [ ] My skill lives in its own public GitHub repo
- [ ] The repo root (or a subdirectory) contains `SKILL.md` with valid frontmatter (`name`, `title`, `description`, `category`, `status`, `triggers`)
- [ ] The `name` in SKILL.md matches the `id` in my registry entry
- [ ] Any config files live in a `config/` subdirectory alongside SKILL.md
- [ ] I've set `minAppVersion` to the AgntSpace version I tested against
- [ ] I've chosen a licence and set the `license` field (SPDX identifier)
- [ ] My skill does not fabricate data, ignore contract actions, or instruct the agent to bypass safety checks
- [ ] I've read [`docs/authoring-skills.md`](../../docs/authoring-skills.md)

See the guide above for the full checklist and review criteria.
