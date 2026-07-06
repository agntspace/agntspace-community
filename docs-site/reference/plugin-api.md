# Plugin API reference

The `agntspace-plugin-api` package is the stable surface for plugin authors. Install it via:

```bash
pip install agntspace-plugin-api
```

Current version: **1.0.x**.

## Public exports

```python
from agntspace_plugin_api import (
    # Plugin author entry points
    PluginBase,
    PluginContext,
    PluginMeta,
    # Hook system
    HookName,
    HookContext,
    HookHandler,
    HookBus,
    FailurePolicy,
    # Tool registration protocol
    ToolRegistry,
)
```

## `PluginBase`

Abstract base class every plugin must extend.

### Methods

#### `init(ctx: PluginContext) -> None`

Abstract. Called once at load time. Register tools, hooks, and routes here. Sync — must not `await`. Raising marks the plugin as failed and skips it.

#### `async_init(ctx: PluginContext) -> None`

Optional. Called after `init()`. Override for async setup (DB connections, API warmup). Default is no-op.

#### `get_router() -> APIRouter | None`

Optional. Return a `fastapi.APIRouter` for custom HTTP endpoints. Mounted under `/api/plugins/<plugin-name>/`.

#### `shutdown() -> None`

Optional. Called on server stop, reverse load order. Clean up background tasks, close connections.

## `PluginContext`

Dataclass passed to `init` / `async_init`. Contains:

| Field | Type | Purpose |
|---|---|---|
| `registry` | `ToolRegistry` | Register tools |
| `vault` | read-only protocol | Read vault files |
| `vault_writer` | writer protocol | Write vault files (contract-gated) |
| `llm` | LLM provider protocol | Call the LLM through the host |
| `settings` | read-only protocol | Host config |
| `db` | `aiosqlite.Connection` | Plugin-scoped SQLite |
| `skill_loader` | skill loader protocol | Read skill bodies + config |
| `plugin_data_dir` | `Path` | Your plugin's state directory |
| `log` | `logging.Logger` | Scoped logger |
| `hooks` | `HookBus \| None` | Register hook handlers |

## `ToolRegistry.register_tool`

```python
ctx.registry.register_tool(
    name="my_tool",
    description="What the tool does (LLM reads this).",
    parameters={...},  # JSON Schema
    handler=sync_fn,  # or:
    async_handler=async_fn,
    contract_action="write_vault",  # required
)
```

Every tool must have a `contract_action`. Tools without one bypass the contract and are rejected at review.

## See also

- [Hook bus reference](/reference/hooks)
- [Contract actions reference](/reference/contract-actions)
- [API stability policy](/reference/api-stability)
- [Plugin authoring guide](/authoring/plugins)
