# Contract actions reference

Every tool a plugin registers must declare a `contract_action`. The AgntSpace contract (the user's `CONTRACT.md`) maps actions to one of three levels:

- **`allow`** — the agent can perform the action without asking
- **`confirm`** — the agent must ask the user first, one confirmation per action per session
- **`block`** — the action is never performed

A plugin cannot choose the level — that's the user's call. A plugin declares *which action* its tools need, and the user picks whether to allow, confirm, or block that action.

## Standard contract actions

The AgntSpace core defines a standard set. Reuse these where possible — don't invent new actions when an existing one fits.

### Reading

| Action | What |
|---|---|
| `read_inbox` | List inbox contents |
| `read_email` | Read individual emails |
| `read_vault` | Read files in the vault |
| `search` | Semantic / keyword search across vault |
| `list_tasks` | Enumerate tasks |
| `query_knowledge` | Query the knowledge graph |

### Creating

| Action | What |
|---|---|
| `write_vault` | Write to the vault |
| `create_task` | Create a task or goal |
| `save_draft` | Save an email draft |
| `modify_wiki` | Edit a wiki article |
| `modify_project` | Edit project metadata |

### Sending / external effects

| Action | What |
|---|---|
| `send_email` | Send email |
| `send_message` | Send a channel message (Telegram/WhatsApp/etc.) |
| `manage_channels` | Change channel configuration |
| `delegate_task` | Dispatch work to a subagent |

### Canvas / UI

| Action | What |
|---|---|
| `canvas_push` | Push content to the canvas workspace |

### Automation

| Action | What |
|---|---|
| `proactive_outreach` | Agent-initiated contact |
| `modify_ontology` | Propose ontology changes |

## Defining a new contract action

Only do this if no existing action fits. In your `plugin.yaml`:

```yaml
contract_actions:
  - my_plugin_dangerous_operation
```

In your plugin's README, document:

- What the action does
- What recommended default level (`allow` / `confirm` / `block`) you suggest
- Why the user should care

On plugin install, AgntSpace surfaces the new action to the user and adds it to their `CONTRACT.md` at your recommended level (but the user can change it at any time).

## How the contract is checked

```python
def my_tool_handler(user_email: str) -> dict:
    # The contract check happens AUTOMATICALLY in the host before
    # your handler runs. By the time your handler executes, the user
    # has already authorised this specific tool call.
    ...

ctx.registry.register_tool(
    name="send_important_email",
    description="...",
    parameters={...},
    handler=my_tool_handler,
    contract_action="send_email",  # <-- enforced here
)
```

You never call a `check_contract()` function yourself. Just declare the action and let the host enforce.

## Anti-patterns

- **Using a broad action to bypass confirmation.** Don't declare `write_vault` when your tool sends an email. Users will be surprised.
- **Registering multiple tools under one action to avoid separate confirmations.** This is fragile and confusing. Each semantically distinct tool should have its own action.
- **Catching `ContractBlockedError` and continuing.** If the contract blocks the tool, the tool did not run. Don't pretend it did.
