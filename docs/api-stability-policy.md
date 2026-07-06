# Plugin API stability policy

The plugin API is the contract between AgntSpace (closed source, evolving) and the community (public plugins, stable expectations). This document defines what that contract promises and what it doesn't.

## Versioning

The `agntspace-plugin-api` PyPI package uses semantic versioning:

- **`MAJOR`** — breaking change to existing stable surfaces (class signatures, enum values, hook contract).
- **`MINOR`** — additions: new hooks, new optional fields, new helper utilities. Existing plugins continue to work.
- **`PATCH`** — bug fixes, docstring improvements, type refinements that don't change behaviour.

The AgntSpace core product has its own version. The plugin API version is independent — `agntspace 2.x` can ship alongside `agntspace-plugin-api 1.x` for several major core releases before any API break.

## The stable surface

The following are **stable** — once public in a major release, they change only through the deprecation process below:

- `PluginBase` and its abstract methods: `init`, `async_init`, `get_router`, `shutdown`
- `PluginContext` field names and types
- `HookName` enum values — removing or renaming a hook is a major version bump
- `HookContext` field names and types
- `HookBus.register`, `HookBus.fire` signatures and semantics
- `_POLICY` (fail-closed vs fail-open per hook)
- Tool registration surface: `ctx.registry.register_tool(...)` and its parameters
- Contract action mechanism: plugins declare `contract_action`, host enforces

## The internal surface (not covered)

The following are **not stable** and may change without notice in any release:

- `agntspace.*` modules imported directly (only `agntspace_plugin_api` is stable)
- Internal implementation of `ToolRegistry` beyond `register_tool`
- Internal implementation of `VaultReader` / `VaultWriter` beyond what `PluginContext` exposes
- Database schemas, SQLite table structures
- Prompt building, system prompt assembly
- Model routing, LLM provider selection
- Contract enforcement internals beyond the contract_action name

If your plugin imports `from agntspace.foo.bar import Baz`, you are on your own. The plugin API forbids this pattern and reviewers will flag it.

## Deprecation process

When a stable surface needs to change:

1. **Deprecation notice** — the next `MINOR` release ships the new surface alongside the old one. The old one emits `DeprecationWarning`. Release notes call it out.
2. **Deprecation window** — at least 6 months, typically 12. Community plugins have time to migrate.
3. **Removal** — the next `MAJOR` release drops the old surface.

Exception: **security fixes**. If a surface is unsound, we may shorten the deprecation window to 30 days. We will announce this explicitly and help affected plugin authors migrate.

## What we promise

- No silent breaks. If your plugin imports only from `agntspace_plugin_api` and you see no deprecation warning in the current release, it will keep working in the next release.
- Advance notice. Breaking changes are discussed in this repository before they ship. Plugin authors are notified via the registry entry's repo URL.
- A migration path. Every deprecation comes with docs explaining the new way to do the same thing.

## What we don't promise

- **Plugin compatibility across AgntSpace major versions.** Core product majors (e.g. `2.x → 3.x`) may carry plugin API majors. Your plugin declares `minAppVersion` in its registry entry; users on an older core won't see you.
- **API for every corner of the product.** If you want to extend something we haven't exposed, open a feature request. We won't expose a surface just because one plugin needs it — we need a pattern and a use case.
- **Plugin survival if abandoned upstream dependencies break.** If your plugin depends on a third-party library that stops working, that's your problem, not ours.

## How to depend on the API

In your plugin's `pyproject.toml` or `requirements.txt`:

```toml
dependencies = [
    "agntspace-plugin-api >= 1.0, < 2.0",
]
```

The range lets you pick up minor and patch updates automatically while protecting you from major breaks.

Declare the same major.minor in your registry entry's `apiVersion` field — AgntSpace uses it to warn users if their core is too old for your plugin.

## Current version

Plugin API version at the time of writing: **`1.0`**. See the [`agntspace-plugin-api` PyPI page](https://pypi.org/project/agntspace-plugin-api/) for the live version.
