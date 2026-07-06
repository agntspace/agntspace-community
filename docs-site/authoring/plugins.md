# Authoring a plugin

A **plugin** is Python code that extends AgntSpace with new tools, hooks, and API routes.

::: tip
If your idea can be expressed as a [skill](/authoring/skills), do that instead. Plugins are for things skills can't do.
:::

## Install the plugin API

```bash
pip install agntspace-plugin-api
```

This gives you stable type stubs to develop against. It does not contain the AgntSpace runtime — the host app provides that at load time.

## Minimum viable plugin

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
  - canvas_push
```

**`plugin.py`**

```python
from agntspace_plugin_api import PluginBase, PluginContext


def my_tool_handler(name: str) -> dict:
    return {"message": f"Hello, {name}!"}


class Plugin(PluginBase):
    def init(self, ctx: PluginContext) -> None:
        ctx.registry.register_tool(
            name="my_tool",
            description="Greets a user by name.",
            parameters={
                "type": "object",
                "properties": {"name": {"type": "string"}},
                "required": ["name"],
            },
            handler=my_tool_handler,
            contract_action="canvas_push",
        )
```

## Four extension points

| Hook | Fires | Failure policy |
|---|---|---|
| `BEFORE_TOOL_CALL` | Before every tool invocation | fail-closed |
| `AFTER_TOOL_CALL` | After every tool invocation | fail-open |
| `BEFORE_AGENT_REPLY` | Before reply sent to user | fail-closed |
| `MESSAGE_RECEIVED` | On inbound channel messages | fail-open |

See the [hook bus reference](/reference/hooks) for detailed semantics.

## What plugins must NOT do

- Bypass the contract
- Call LLM providers directly (use `ctx.llm`)
- Read/write the vault outside `ctx.vault` / `ctx.vault_writer`
- Access the network without rate limits
- Spawn long-lived subprocesses without cleanup
- Load executable code from URLs at runtime
- Inject prompt text into the agent's system prompt

## Full guide

Complete reference including lifecycle, plugin data directory, custom API routes, and the submission checklist is in the [community repo guide](https://github.com/agntspace/agntspace-community/blob/main/docs/authoring-plugins.md).
