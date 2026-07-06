---
layout: home

hero:
  name: "AgntSpace"
  text: "Developer documentation"
  tagline: Extend your personal AI agent with skills, plugins, and vault templates.
  actions:
    - theme: brand
      text: Write a skill
      link: /authoring/skills
    - theme: alt
      text: Write a plugin
      link: /authoring/plugins
    - theme: alt
      text: Plugin API reference
      link: /reference/plugin-api

features:
  - title: Skills
    details: Teach the agent new behaviours with a SKILL.md and YAML config. No Python required. Installable from any public GitHub repo.
    icon: 📝
    link: /authoring/skills
  - title: Plugins
    details: Register tools, hooks, and API routes in Python. Four stable extension points with strict contract enforcement.
    icon: 🔌
    link: /authoring/plugins
  - title: Vault templates
    details: Ship a curated starter vault — identity, skills, agents, sample projects — for a specific workflow.
    icon: 📦
    link: /authoring/vault-templates
  - title: MCP server + client
    details: AgntSpace exposes itself as MCP and connects to external MCP servers. Community effort on MCP servers flows for free.
    icon: 🔗
    link: https://github.com/agntspace/agntspace-community
---

## What is AgntSpace?

AgntSpace is a personal AI agent platform with persistent identity, a user-editable contract, evolving trust, memory consolidation, and multi-agent orchestration. The core product is proprietary and distributed through [PyPI](https://pypi.org/project/agntspace/).

This site is the developer documentation for **extending** AgntSpace. If you're looking for user documentation (how to install, how to onboard, how to use the app), visit [agntspace.com](https://agntspace.com).

## Pick your path

You have three ways to contribute to the AgntSpace ecosystem:

| You want to... | Contribute a... | Get started |
|---|---|---|
| Teach the agent a reusable behaviour with no code | **Skill** | [Skill authoring guide →](/authoring/skills) |
| Add a tool, intercept a hook, or expose an HTTP route | **Plugin** | [Plugin authoring guide →](/authoring/plugins) |
| Share a starter vault for a workflow | **Vault template** | [Vault template guide →](/authoring/vault-templates) |

## Publishing

Every community contribution lives in **your own** public GitHub repo. You submit a one-line entry to the [agntspace-community registry](https://github.com/agntspace/agntspace-community) and the app picks it up from there. You keep stars, issues, and donations; we keep the curation surface.

## Help

- **Community repo** — [agntspace-community](https://github.com/agntspace/agntspace-community)
- **Discussions** — [Q&A, show-and-tell](https://github.com/agntspace/agntspace-community/discussions)
- **Discord** — [discord.gg/agntspace](https://agntspace.com) *(link on the main site)*
- **Security** — [private security advisory](https://github.com/agntspace/agntspace-community/security/advisories/new)
