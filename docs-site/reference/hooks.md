# Hook bus reference

AgntSpace exposes four hook points where plugins can observe or modify agent behaviour. Hooks are registered via `ctx.hooks.register(...)` in your plugin's `init()`.

Always check `ctx.hooks is not None` — older hosts may not expose hooks.

## The four hooks

### `BEFORE_TOOL_CALL`

Fires before every tool invocation. Fail-closed.

```python
async def before(ctx: HookContext) -> None:
    # ctx.tool_name, ctx.tool_input are populated
    # Set ctx.veto = True + ctx.veto_reason = "..." to abort the call
    pass
```

**Use for:** rate limiting, input validation, argument rewriting, vetoing expensive calls.

### `AFTER_TOOL_CALL`

Fires after every tool returns. Fail-open.

```python
async def after(ctx: HookContext) -> None:
    # ctx.tool_name, ctx.tool_input, ctx.tool_result are populated
    # Modify ctx.tool_result in place to rewrite what the agent sees
    pass
```

**Use for:** logging, result redaction, format normalisation, cost tracking.

### `BEFORE_AGENT_REPLY`

Fires before the agent's text reply is sent to the user. Fail-closed.

```python
async def filter_reply(ctx: HookContext) -> None:
    # ctx.reply_text is populated
    # Modify in place to change what the user sees
    ctx.reply_text = scrub_pii(ctx.reply_text)
```

**Use for:** PII redaction, content filters, profanity scrubbing, formatting.

### `MESSAGE_RECEIVED`

Fires for every inbound channel message before the agent sees it. Fail-open.

```python
async def on_message(ctx: HookContext) -> None:
    # ctx.message_text, ctx.channel, ctx.sender are populated
    # Set ctx.veto = True to drop the message (e.g. spam filter)
    # Modify ctx.message_text to translate / preprocess
    pass
```

**Use for:** translation, spam dropping, auto-responses, metadata enrichment.

## Failure policy

| Hook | Policy | On exception |
|---|---|---|
| `BEFORE_TOOL_CALL` | fail-closed | Veto the call, chain aborts |
| `AFTER_TOOL_CALL` | fail-open | Log, chain continues |
| `BEFORE_AGENT_REPLY` | fail-closed | Reply is blocked, user sees an error |
| `MESSAGE_RECEIVED` | fail-open | Log, chain continues |

Broken plugins are logged as a medium-importance activity event with the plugin name and error — users can see which plugin is misbehaving.

## Priority

Handlers run in ascending priority order. Default priority is 50. Lower runs first. Handlers see each other's mutations.

```python
ctx.hooks.register(
    HookName.BEFORE_TOOL_CALL,
    my_handler,
    plugin_name="my-plugin",
    priority=20,  # runs before default-priority handlers
)
```

Pick priority based on responsibility, not self-importance:

- **0–20** — input validation, rate limiting, veto
- **30–50** — logging, observation
- **60–80** — transformation, enrichment
- **90–100** — final formatting, last-chance checks

## What hooks cannot do

- **Inject prompt text.** `before_prompt_build` and `before_agent_start` are deliberately not exposed. We don't gate them behind an opt-in flag; we don't expose the surface at all.
- **Access the LLM directly.** Go through `ctx.llm` so routing and cost tracking work.
- **Escape the contract.** Plugin handlers run AFTER the contract has already gated the tool call. A handler can `veto=True` a contract-allowed call (narrowing), but cannot make a contract-blocked call succeed.
