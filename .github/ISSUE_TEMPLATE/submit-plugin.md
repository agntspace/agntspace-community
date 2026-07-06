---
name: Submit a plugin
about: Propose adding your plugin to the community registry
title: "[Plugin] "
labels: "plugin-submission"
---

Open a pull request, not an issue — add one entry to [`registry/plugins-index.json`](../../registry/plugins-index.json).

**Before you open the PR, check:**

- [ ] Plugin lives in its own public GitHub repo
- [ ] `plugin.yaml` declares `name`, `version`, `title`, `description`, `author`, `license`, `provides`, and `contract_actions` for any tools it registers
- [ ] `plugin.py` exports a `Plugin` class that inherits `agntspace_plugin_api.PluginBase`
- [ ] `minAppVersion` and `apiVersion` are set to the versions I tested against
- [ ] All new contract actions are documented in my plugin's README with suggested default levels (allow/confirm/block)
- [ ] No plugin code bypasses the contract layer, accesses the filesystem outside `ctx.plugin_data_dir` and the vault, spawns long-lived subprocesses without lifecycle management, or adds network calls without rate limits
- [ ] I've read [`docs/authoring-plugins.md`](../../docs/authoring-plugins.md) and [`docs/api-stability-policy.md`](../../docs/api-stability-policy.md)

Plugin review is deeper than skill review because plugins execute code in the user's process. Expect 1–2 review rounds on the first submission.
