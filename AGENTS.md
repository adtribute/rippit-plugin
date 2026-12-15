# Agent instructions — rippit-plugin

This repository packages the official **Rippit** plugin for AI coding agents and assistants. It bundles a connection to the hosted Rippit MCP server and reusable workflow skills under `skills/`.

## Using the Rippit MCP server

- **Endpoint:** `https://mcp.rippit.com/mcp` (Streamable HTTP).
- **Authentication:** OAuth 2.1 browser authorization scoped to the signed-in user's Rippit workspace. There are no static API keys or tokens in this repository—never ask users to paste credentials into chat or commit secrets here.
- **Unauthenticated / `401` handling:** If `https://mcp.rippit.com/mcp` returns `401 Unauthorized` and no browser authorization prompt opens, tell the user to create or sign in to a Rippit account at `https://app.rippit.com/signup` and then reconnect the `rippit` MCP server (for example, `/mcp` in Claude Code) to complete OAuth sign-in.
- **Core workflow:** Discover available tables (`list_data_sources`, `describe_table`), build a worksheet (`create_worksheet`), add AI enrichment columns (`enrich_worksheet`, poll with `get_enrich_status`), and aggregate or read rows (`aggregate_table`, `read_table`) to produce findings grounded in verbatim customer quotes and linked back to the saved Rippit worksheet.
- **Completion:** Check that the intended rows have loaded before enrichment. Poll `get_enrich_status` with the worksheet and job IDs. Only a `finished` status confirms success.
- **Delivery:** Keep drafts in chat until the user approves the exact destination and content. Confirm any recurring delivery separately.

## Using the skills

Skills live in `skills/<skill-name>/SKILL.md` and follow the [Agent Skills](https://agentskills.io/specification) format. Read the matching `SKILL.md` before executing its workflow:

| Skill | When to use |
| --- | --- |
| `rippit-win-loss-analysis` | Compare won and lost deals against buyer quotes, CRM reasons and deal value. |
| `rippit-renewal-risk-watch` | Rank accounts with churn or downgrade signals and show the evidence for each. |
| `rippit-competitor-threat-alert` | Find customers evaluating alternatives and the reasons they give. |
| `rippit-churn-risk-bug-watch` | Prioritize reported bugs by affected accounts, blocked work and revenue. |
| `rippit-feature-gap-analysis` | Rank missing capabilities by customer impact and deals at stake. |
| `rippit-launch-feedback` | Track praise, confusion, friction and bugs after a launch. |
| `rippit-voice-of-customer-monitor` | Collect verified customer phrases by theme and audience for messaging research. |
| `rippit-aeo-seo-optimization` | Build an SEO/AEO content strategy and draft pieces grounded in real customer conversations. |
| `rippit-chatbot-analysis` | Compare chatbot vs. human agent performance, find deflection gaps, and prioritize KB updates. |
| `rippit-double-click` | Iteratively drill deeper into a strict subset of tickets. Only invoke when explicitly requested; do not auto-trigger. |
| `rippit-escalation-finder` | Surface brewing legal, PR, exec, or churn-risk escalations and prepare a Slack digest. |
| `rippit-qa-program-revamp` | Design or run a ticket-insights QA program measuring root cause, avoidability, and churn risk across every ticket. |
| `rippit-support-shoutouts` | Find standout customer support interactions and draft recognition posts; never post to a shared channel without explicit user confirmation. |
| `rippit-tool-bakeoff` | Run a head-to-head comparison between Rippit MCP and another analytics tool on the same question. |

## Repository layout and maintenance

- `plugin.json` and `mcp.json` follow the [Agent Plugins 1.0.0 specification](https://agent-plugins.org/specification) (components are discovered at fixed paths: `skills/` and `mcp.json`).
- `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, and `.mcp.json` provide platform-specific manifests for Claude Code, Codex, and Cursor.
- When updating plugin metadata (`version`, `description`, `keywords`, `author`, `homepage`, `repository`, `license`), keep root `plugin.json` and the platform-specific manifests in sync.
- Keep `skills/*/SKILL.md` frontmatter `name` identical to its parent directory name.
