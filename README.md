<img src="assets/logo.svg" alt="Rippit" width="72">

# Rippit plugin

Ask your AI assistant to analyze sales calls, support tickets, customer accounts and CSVs in Rippit. It can classify records, count patterns and link findings to the original evidence. Reopen the analysis in a saved worksheet or use a pipeline to keep monitoring new activity.

## Try it

| Workflow | Example request |
| --- | --- |
| Win/loss analysis | Why did we lose deals last quarter? Compare the CRM reason with what buyers said on calls. |
| Competitive intelligence | Which competitors came up more often this month? Show me what buyers preferred about them. |
| Account monitoring | Draft a weekly renewal risk digest for account owners. Show a sample before turning it on. |
| Product feedback | Which bugs are blocking renewals, and how did feedback change after our launch? |
| Voice of the customer | What words do buyers use to describe the problem our product solves? |
| CSV analysis | Group the feedback in this CSV by root cause. How many rows did you analyze, and which examples support the top three themes? |
| Customer support | Where do bot handoffs end in a resolution, and which help articles would close the gap? |
| AI search visibility | Which buyer questions lead AI assistants to cite our competitors? Compare their sources with ours. |

A worksheet copies up to 10,000 rows at a time. For larger analyses, the skills guide your assistant to split the work or explain what it sampled. AI enrichment and model searches can [use credits](https://docs.rippit.com/billing). [Pipelines](https://docs.rippit.com/pipelines/overview) can run on a schedule. Review the recipients, actions and cost before activation. Even a test can deliver real messages. Approve test sends and activation separately.

## Install

Choose one setup path. A plugin bundles the skills and MCP connection. If you already installed the plugin, skip manual MCP setup to avoid duplicate tools.

### Claude Code

Run this in Claude Code (2.1.275 or newer).

```text
/plugin install rippit --marketplace adtribute/rippit-plugin
```

On earlier versions, add the marketplace and install the plugin in two steps.

```text
/plugin marketplace add adtribute/rippit-plugin
/plugin install rippit@rippit
```

### Codex and ChatGPT

Open the [Rippit listing](https://chatgpt.com/plugins/plugin_asdk_app_6a860a7e55888191a2186b19e03fe4b1) or search for **Rippit** under `/plugins` in the Codex CLI. Install, sign in and start a new session. See [Codex setup](https://docs.rippit.com/clients/codex) for the IDE extension and manual options.

### Cursor and Grok Build

Install Rippit from the [marketplace](https://cursor.com/marketplace) if available, or follow the [Grok Build connection steps](https://docs.rippit.com/clients/grok-build) for MCP access. If you connect only the server, install the skills separately.

### Skills CLI

[Skills CLI](https://skills.sh/docs/cli) installs the workflows. Connect the Rippit MCP server separately if it is missing.

```sh
npx skills add adtribute/rippit-plugin
```

### Other clients

Point [Agent Plugins](https://agent-plugins.org/specification) clients at this repository. The portable package uses `plugin.json`, `mcp.json` and `skills/`.

For MCP-only clients, add `https://mcp.rippit.com/mcp` with Streamable HTTP. Clients that accept an `mcpServers` configuration can use this entry.

```json
{ "mcpServers": { "rippit": { "type": "http", "url": "https://mcp.rippit.com/mcp" } } }
```

## Sign in and verify

Authorize Rippit in your browser. OAuth uses your account's workspace permissions. You never need to paste credentials into chat.

If the server returns `401 Unauthorized` and no browser opens, [sign in or create a Rippit account](https://app.rippit.com/signup), then reconnect `rippit` in your client. In Claude Code, run `/mcp` and choose **Authenticate**. For other clients see [connection help](https://docs.rippit.com/mcp-server/overview).

Start a new session and ask **“Use Rippit to list my data sources.”** Which [tools](https://docs.rippit.com/mcp-server/tools) are available depends on your access and client.

## Bundled skills

Start with `rippit` for a general question or choose one of the specialist workflows below.

| Skill | What it does |
| --- | --- |
| [rippit](skills/rippit/SKILL.md) | Discover data, validate coverage, verify evidence and draft recurring pipelines. |
| [rippit-win-loss-analysis](skills/rippit-win-loss-analysis/SKILL.md) | Compare won and lost deals against buyer quotes, CRM reasons and deal value. |
| [rippit-renewal-risk-watch](skills/rippit-renewal-risk-watch/SKILL.md) | Track renewal risk, changes in usage and expansion opportunities by account. |
| [rippit-competitor-threat-alert](skills/rippit-competitor-threat-alert/SKILL.md) | Compare rivals, update sales battlecards and flag customers considering a switch. |
| [rippit-churn-risk-bug-watch](skills/rippit-churn-risk-bug-watch/SKILL.md) | Prioritize reported bugs by affected accounts, blocked work and revenue. |
| [rippit-feature-gap-analysis](skills/rippit-feature-gap-analysis/SKILL.md) | Rank missing capabilities by customer impact and deals at stake. |
| [rippit-launch-feedback](skills/rippit-launch-feedback/SKILL.md) | Track praise, confusion, friction and bugs after a launch. |
| [rippit-voice-of-customer-monitor](skills/rippit-voice-of-customer-monitor/SKILL.md) | Collect verified customer phrases by theme and audience for messaging research. |
| [rippit-csv-analysis](skills/rippit-csv-analysis/SKILL.md) | Import a CSV, reconcile rows and analyze structured or free-text data. |
| [rippit-double-click](skills/rippit-double-click/SKILL.md) | Drill into a progressively narrower subset when explicitly requested. |
| [rippit-escalation-finder](skills/rippit-escalation-finder/SKILL.md) | Rank unresolved risks and draft a Slack digest. |
| [rippit-qa-program-revamp](skills/rippit-qa-program-revamp/SKILL.md) | Measure avoidable contacts, resolution quality and customer risk. |
| [rippit-chatbot-analysis](skills/rippit-chatbot-analysis/SKILL.md) | Compare bot-only and handoff outcomes and prioritize help content. |
| [rippit-support-shoutouts](skills/rippit-support-shoutouts/SKILL.md) | Verify moments of excellent service and draft recognition posts. |
| [rippit-aeo-seo-optimization](skills/rippit-aeo-seo-optimization/SKILL.md) | Measure AI mentions and citations and draft content around customer needs. |
| [rippit-tool-bakeoff](skills/rippit-tool-bakeoff/SKILL.md) | Compare Rippit with another analysis tool on the same question, on request. |

## License

[MIT](LICENSE) covers this repository. The Rippit service has its own [terms of service](https://rippit.com/terms-of-service) and [privacy policy](https://rippit.com/privacy-policy).
