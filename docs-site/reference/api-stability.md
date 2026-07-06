# API stability policy

The plugin API is a public contract. This page states what version `1.x` of `agntspace-plugin-api` promises.

## Versioning

Semantic versioning:

- **MAJOR** — breaking change to stable surfaces
- **MINOR** — additions (new hooks, new fields, new helpers)
- **PATCH** — bug fixes, docstring improvements

The AgntSpace core has its own version. Plugin API `1.x` can ship alongside core `2.x`, `3.x`, … without forcing plugin authors to migrate on every core release.

## Stable surface

The following are **stable** once shipped in a major release. Changes go through deprecation.

- `PluginBase` abstract methods: `init`, `async_init`, `get_router`, `shutdown`
- `PluginContext` field names and types
- `HookName` enum values — removing one is a major bump
- `HookContext` field names and types
- `HookBus.register`, `HookBus.fire` signatures
- Failure policy per hook (`fail_closed` / `fail_open`)
- `ToolRegistry.register_tool` signature
- Contract action enforcement mechanism

## Not stable

Everything else is internal. If your plugin imports from `agntspace.*` directly, you're on your own.

- `agntspace.*` modules (only `agntspace_plugin_api` is stable)
- Internal implementation of `ToolRegistry` beyond `register_tool`
- Database schemas, SQLite table structures
- Prompt assembly, model routing, LLM provider selection
- Contract enforcement internals beyond the action name
- Vault reader/writer implementation beyond what `PluginContext` exposes

## Deprecation process

1. **Deprecation notice** — next `MINOR` ships the new surface alongside the old. The old emits `DeprecationWarning`. Release notes call it out.
2. **Deprecation window** — at least 6 months, typically 12.
3. **Removal** — next `MAJOR` drops the old surface.

**Exception — security fixes.** If a surface is unsound, the window may be 30 days. We will announce explicitly and help you migrate.

## What we promise

- No silent breaks if your plugin only imports from `agntspace_plugin_api`
- Advance notice of breaking changes in this repo's Discussions
- A documented migration path for every deprecation

## What we don't promise

- **Plugin compatibility across core majors.** Your `minAppVersion` field guards against this.
- **API for every corner of the product.** Open a feature request if you need a new surface — we'll discuss.
- **Plugin survival if a third-party dep breaks.** That's yours to track.

## Dependency declaration

In your plugin's `pyproject.toml`:

```toml
dependencies = [
    "agntspace-plugin-api >= 1.0, < 2.0",
]
```

In your registry entry:

```json
{
  "apiVersion": "1.0",
  "minAppVersion": "1.29"
}
```

`apiVersion` tracks the plugin API package; `minAppVersion` tracks the AgntSpace core.
