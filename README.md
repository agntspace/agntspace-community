# AgntSpace Community

This is the community hub for [AgntSpace](https://agntspace.com) — the AI agent that knows who it is and who you are.

AgntSpace is proprietary software distributed through [PyPI](https://pypi.org/project/agntspace/). The product source is not open, but the ways the community can **extend, customise, and contribute** are. This repository is the public surface for all of that.

## What lives here

This repo contains **no product source code**. It hosts:

- **[`registry/`](./registry/)** — three JSON indexes of community contributions
  - [`skills-index.json`](./registry/skills-index.json) — reusable behaviours (YAML + Markdown, no code)
  - [`plugins-index.json`](./registry/plugins-index.json) — Python plugins that add tools, hooks, or routes
  - [`vault-templates-index.json`](./registry/vault-templates-index.json) — starter vaults for specific workflows
- **[`schemas/`](./schemas/)** — JSON Schemas that validate every registry entry
- **[`docs/`](./docs/)** — author guides and the API stability policy
- **[`docs-site/`](./docs-site/)** — source for [docs.agntspace.com](https://docs.agntspace.com)
- **Issues** — bug reports, feature requests, security advisories
- **Discussions** — Q&A, show & tell, show-your-skill

## How contribution works

AgntSpace follows the **Obsidian model**:

1. You build your skill / plugin / vault-template in your own GitHub repo.
2. You open a pull request that adds one entry to the appropriate `registry/*.json` file.
3. Maintainers review the first submission for security, quality, and fit.
4. Once merged, your entry is discoverable from inside the AgntSpace app.
5. Future updates ship automatically when you bump the version in your own repo — no re-review needed.

You keep your stars, your issue tracker, your donations.
We keep a clean curation surface.

## Pick your contribution type

| You want to... | Contribute a... | Guide |
|---|---|---|
| Teach the agent a new reusable behaviour without writing code | **Skill** (YAML + Markdown) | [`docs/authoring-skills.md`](./docs/authoring-skills.md) |
| Add a new tool, hook handler, or API route | **Plugin** (Python) | [`docs/authoring-plugins.md`](./docs/authoring-plugins.md) |
| Share a curated starter vault for a workflow | **Vault template** | [`docs/authoring-vault-templates.md`](./docs/authoring-vault-templates.md) |

## Support & community

- **Bug reports** → open an issue in this repo
- **Questions, ideas, show-and-tell** → [Discussions](./discussions)
- **Chat** → Discord (see agntspace.com for the invite)
- **Security** → open a [security advisory](./security/advisories/new), do not file a public issue

## License

Contributions to this repository (registry entries, docs, schemas) are licensed under CC-BY-4.0 so anyone can reference or mirror them.

Individual skills, plugins, and vault templates are licensed under whatever licence their author chose (each registry entry carries a `license` field). Pick your own; MIT or Apache-2.0 are common.

The AgntSpace core product itself is proprietary — this repository does not contain, ship, or imply a licence for it.

---

Maintained by Archer Futura Technologies AB, Stockholm.
