# Agent instructions — rippit-plugin

This repository packages the official **Rippit** plugin for AI coding agents and assistants. It bundles a connection to the hosted Rippit MCP server and reusable workflow skills under `skills/`.

## Using the Rippit MCP server

- **Endpoint:** `https://mcp.rippit.com/mcp` (Streamable HTTP).
- **Authentication:** OAuth 2.1 browser authorization scoped to the signed-in user's Rippit workspace. There are no static API keys or tokens in this repository—never ask users to paste credentials into chat or commit secrets here.
- **Unauthenticated / `401` handling:** If `https://mcp.rippit.com/mcp` returns `401 Unauthorized` and no browser authorization prompt opens, tell the user to create or sign in to a Rippit account at `https://app.rippit.com/signup` and then reconnect the `rippit` MCP server (for example, `/mcp` in Claude Code) to complete OAuth sign-in.
- For analysis, read the [general Rippit skill](skills/rippit/SKILL.md) for source discovery, the 10,000-row copy limit, enrichment status and verified evidence. Follow the current tool schemas for the connected workspace.
- Before enrichment, verify that the intended rows have loaded. Only a `finished` status confirms success. Check populated counts before drawing conclusions.
- Keep drafts in chat until the user approves the exact destination and content.
- For recurring work draft a Rippit pipeline when available. Tests can cause real sends and writes. Confirm external test actions and obtain separate, explicit approval for activation.

## Using the skills

Skills live in `skills/<skill-name>/SKILL.md` and follow the [Agent Skills](https://agentskills.io/specification) format. Read the matching `SKILL.md` before executing its workflow:

| Skill | When to use |
| --- | --- |
| `rippit` | Analyze business records, create worksheets and build Rippit pipelines. |
| `rippit-win-loss-analysis` | Compare won and lost deals against buyer quotes, CRM reasons and deal value. |
| `rippit-renewal-risk-watch` | Track renewal risk, changes in usage and expansion opportunities by account. |
| `rippit-competitor-threat-alert` | Compare rivals, update sales battlecards and flag customers considering a switch. |
| `rippit-churn-risk-bug-watch` | Prioritize reported bugs by affected accounts, blocked work and revenue. |
| `rippit-feature-gap-analysis` | Rank missing capabilities by customer impact and deals at stake. |
| `rippit-launch-feedback` | Track praise, confusion, friction and bugs after a launch. |
| `rippit-voice-of-customer-monitor` | Collect verified customer phrases by theme and audience for messaging research. |
| `rippit-csv-analysis` | Choose an import path and verify coverage before analyzing a CSV. |
| `rippit-aeo-seo-optimization` | Measure AI mentions and citations and draft search content from customer evidence. |
| `rippit-chatbot-analysis` | Compare chatbot vs. human agent performance, find deflection gaps, and prioritize KB updates. |
| `rippit-double-click` | Drill into one identified segment in stages, with a child worksheet for each level. |
| `rippit-escalation-finder` | Surface brewing legal, PR, exec, or churn-risk escalations and prepare a Slack digest. |
| `rippit-qa-program-revamp` | Design or run a ticket-insights QA program measuring root cause, avoidability, and churn risk across every ticket. |
| `rippit-support-shoutouts` | Find standout customer support interactions and draft recognition posts; never post to a shared channel without explicit user confirmation. |
| `rippit-tool-bakeoff` | Compare Rippit with another analysis tool on the same question, only when the user asks for that comparison. |

## Repository layout and maintenance

- `plugin.json` and `mcp.json` follow the [Agent Plugins 1.0.0 specification](https://agent-plugins.org/specification) (components are discovered at fixed paths: `skills/` and `mcp.json`).
- `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.cursor-plugin/plugin.json`, and `.mcp.json` provide platform-specific manifests for Claude Code, Codex, and Cursor.
- When updating plugin metadata (`version`, `description`, `keywords`, `author`, `homepage`, `repository`, `license`), keep root `plugin.json` and the platform-specific manifests in sync. The exception is `description` and `keywords` in `.claude-plugin/plugin.json` and `.claude-plugin/marketplace.json`: they hold the Claude directory listing copy and only need to match each other.
- Keep `skills/*/SKILL.md` frontmatter `name` identical to its parent directory name and list every skill here and in the README.
- Write each skill `description` for the person who installs the plugin. Say what the skill does in Rippit, then when to use it, in two or three sentences. Leave out trigger phrases that another tool's request would also match.
- The general skill adapts the [Rippit installer skill](https://docs.rippit.com/.well-known/skills/rippit/SKILL.md). Compare workflow changes with that source. Keep the essential checks in each specialist skill so it can be installed on its own.
- Follow [the validation workflow](.github/workflows/validate.yml) for schema, metadata, skill and client discovery checks. They require no Rippit sign-in.
