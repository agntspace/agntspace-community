# Authoring a community plugin

A **plugin** is Python code that extends AgntSpace at four choke points:

- Register new **tools** the agent can call
- Hook into **tool calls** to rate-limit, transform, or veto
- Hook into **agent replies** to filter, redact, or post-process
- Hook into **channel messages** (WhatsApp, Telegram, etc.) for preprocessing

Plugins are more powerful than skills — and carry more responsibility. If your idea can be expressed as a SKILL.md, do that instead. Plugins are for things skills can't do.

## Before you start

Install the plugin API type stubs:

```bash
pip install agntspace-plugin-api
```

This gives you `PluginBase`, `PluginContext`, `HookName`, and `HookContext` with full type signatures. It does **not** contain the AgntSpace runtime — your plugin imports from it for typing, but the actual runtime is provided by the host app at load time.

## Minimum viable plugin

```
my-plugin/
├── plugin.yaml
├── plugin.py
└── README.md
```

**`plugin.yaml`**

```yaml
name: my-plugin
version: "0.1.0"
title: "My Plugin"
description: "One sentence about what this plugin does."
author: "Your Name"
license: MIT
provides:
  tools:
    - my_tool
contract_actions:
  - write_vault
```

**`plugin.py`**

```python
from agntspace_plugin_api import PluginBase, PluginContext


def my_tool_handler(greeting: str, name: str) -> dict:
    return {"message": f"{greeting}, {name}!"}


class Plugin(PluginBase):
    def init(self, ctx: PluginContext) -> None:
        ctx.registry.register_tool(
            name="my_tool",
            description="Greets a user with a custom greeting.",
            parameters={
                "type": "object",
                "properties": {
                    "greeting": {"type": "string"},
                    "name": {"type": "string"},
                },
                "required": ["greeting", "name"],
            },
            handler=my_tool_handler,
            contract_action="write_vault",
        )
```

That's a complete plugin. Drop it in a GitHub repo, point a registry entry at it.

## The four extension points

### 1. Tools

Use `ctx.registry.register_tool(...)` to add a callable the agent can invoke. Each tool has a name, description, JSON-schema parameters, a handler (sync or async), and a `contract_action` that maps to the user's CONTRACT.md.

**Sync handler:**
```python
def my_handler(arg1: str) -> dict:
    return {"result": "..."}

ctx.registry.register_tool(..., handler=my_handler)
```

**Async handler** (preferred for I/O-bound work):
```python
async def my_handler(arg1: str) -> dict:
    return {"result": "..."}

ctx.registry.register_tool(..., async_handler=my_handler)
```

Always pass `contract_action`. Tools without one bypass the contract and will be rejected at review.

### 2. Tool-call hooks

```python
from agntspace_plugin_api import HookName, HookContext

async def before_tool(hook_ctx: HookContext) -> None:
    if hook_ctx.tool_name == "send_email" and len(hook_ctx.tool_input.get("body", "")) > 10_000:
        hook_ctx.veto = True
        hook_ctx.veto_reason = "email body too long"

class Plugin(PluginBase):
    def init(self, ctx: PluginContext) -> None:
        if ctx.hooks:
            ctx.hooks.register(
                HookName.BEFORE_TOOL_CALL,
                before_tool,
                plugin_name="email-guard",
                priority=20,
            )
```

`before_tool_call` is **fail-closed**. A handler exception vetoes the call. `after_tool_call` is fail-open.

### 3. Reply hook

`before_agent_reply` runs before the agent's text is sent to the user. Use for PII redaction, content filters, or format fixes.

```python
async def scrub_reply(hook_ctx: HookContext) -> None:
    hook_ctx.reply_text = hook_ctx.reply_text.replace("foo", "bar")
```

Also fail-closed.

### 4. Message hook

`message_received` fires for every inbound channel message (Telegram, WhatsApp, etc.) before the agent sees it. Use for translation, spam drop, or metadata enrichment.

```python
async def translate_inbound(hook_ctx: HookContext) -> None:
    if hook_ctx.channel == "whatsapp" and is_spanish(hook_ctx.message_text):
        hook_ctx.message_text = translate(hook_ctx.message_text, target="en")
        hook_ctx.metadata["original_text"] = hook_ctx.message_text
```

Fail-open — handler errors don't block message delivery.

## Lifecycle

1. **Discovery** — `plugin.yaml` found by PluginManager
2. **Load** — `plugin.py` imported, `Plugin()` instantiated
3. **Sync init** — `plugin.init(ctx)` called. Register tools, hooks, routes here.
4. **Async init** — `await plugin.async_init(ctx)` called if overridden. DB connections, API warmup.
5. **Ready** — plugin is live
6. **Shutdown** — `plugin.shutdown()` called on server stop (reverse order of load)

Don't do heavy work in `init()`; use `async_init()` for anything that awaits.

## Plugin data

Each plugin gets a data directory at `ctx.plugin_data_dir` (typically `<vault>/agntspace/plugin-data/<your-plugin-name>/`). Write state there, not to the vault directly, not to `~/.agntspace/`.

## Custom API routes

If your plugin needs HTTP endpoints for a UI or webhook:

```python
from fastapi import APIRouter

class Plugin(PluginBase):
    def init(self, ctx: PluginContext) -> None:
        self._router = APIRouter(prefix=f"/plugins/{ctx.plugin_data_dir.name}")

        @self._router.get("/status")
        async def status():
            return {"ok": True}

    def get_router(self):
        return self._router
```

Routes mount at `/api/plugins/<your-plugin-name>/*`.

## What plugins must NOT do

- Bypass the contract. Every tool has a `contract_action`.
- Call LLM providers directly. Use `ctx.llm` so cost tracking, routing, and retries work.
- Read or write the vault outside `ctx.vault` / `ctx.vault_writer`. Raw `open()` calls skip the audit trail.
- Access the network without rate limits. Plugins that hammer external APIs will be rejected.
- Spawn long-lived subprocesses without cleanup in `shutdown()`.
- Load or execute signed code from a URL at runtime. Everything must be present at install time.
- Inject prompt text into the agent's system prompt. That surface is deliberately closed.

## Versioning

Plugins declare `apiVersion` in their registry entry. Major version bumps in the plugin API are rare; minor additions are additive. See [`api-stability-policy.md`](./api-stability-policy.md) for what the version promises.

## Submission checklist

- [ ] Public GitHub repo
- [ ] `plugin.yaml` complete
- [ ] `plugin.py` exports a `Plugin(PluginBase)` class
- [ ] All tools declare `contract_action`
- [ ] No code calls the network on `init()` — use `async_init()` with timeouts
- [ ] `README.md` in your repo covers: what it does, contract actions it needs and why, how to install, how to report bugs
- [ ] Version tag pushed (`git tag v0.1.0 && git push --tags`)
- [ ] I've read [`api-stability-policy.md`](./api-stability-policy.md)
