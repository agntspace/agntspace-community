# Security policy

## Reporting a vulnerability

Please **do not open a public issue** for security-related bugs.

Instead, use GitHub's private reporting:

- [Open a new security advisory](https://github.com/agntspace/agntspace-community/security/advisories/new)
- Or email `security@agntspace.com` if you prefer email

We will acknowledge receipt within 72 hours and send an estimated timeline for a fix.

## Scope

This repository covers the **community registry and documentation**. It contains no product source. Reports about:

- **The AgntSpace core product** — report through this repo's advisory path; we will route internally.
- **A third-party skill, plugin, or vault template listed in the registry** — report to the author's own repo first. If the author is unresponsive, report here and we will consider removing the entry.
- **The registry JSON itself** (schema bypass, malicious entry) — report here.

## What counts as a vulnerability

- Any skill or plugin in the registry that bypasses contract enforcement, exfiltrates vault data, or silently executes unsigned code
- Schema injection via registry fields
- Cross-site scripting or markdown injection in documentation
- Dependency vulnerabilities that affect users installing registry items

## Coordinated disclosure

We practise coordinated disclosure. We will work with you to agree on a disclosure date, typically 30–90 days after a fix is available depending on severity and deployment complexity.
