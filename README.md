<img src="assets/logo.svg" alt="Rippit" width="72">

# Rippit plugin

Use Rippit to answer questions about customers across sales calls, support tickets, CRM records and other business data. The plugin connects your AI tool to Rippit and includes 14 workflows for sales, customer success, product, marketing and support.

## What you can do with it

- **Explain a sales outcome.** Ask “Why did we lose deals last quarter?” Compare the reasons buyers gave with the ones your team recorded in the CRM.
- **Spot renewal risks.** Find accounts discussing a switch and see which concerns keep coming up.
- **Prioritize product work.** Rank bugs and feature gaps by the accounts they affect. Check what customers say after a launch.
- **Write in your customers' words.** Collect the phrases different audiences use to describe a problem and verify them against the original messages.

Rippit can analyze connected data from tools such as Gong, Salesforce, Zendesk, Intercom and Snowflake, as well as uploaded files. It adds AI columns to saved worksheets so you can group results, check the underlying records and revisit the analysis. Revenue breakdowns require reliable account or deal IDs and amounts.

## Install

**Cursor.** Install from the [Cursor marketplace](https://cursor.com/marketplace), or add this repository as a plugin source.

**Claude Code.** Install the plugin from this repository's marketplace:

```
/plugin install rippit --marketplace adtribute/rippit-plugin
```

On older versions, run `/plugin marketplace add adtribute/rippit-plugin` first, then `/plugin install rippit`.

**Codex.** Install `rippit` from the plugin marketplace.

**Grok.** Install `rippit` from the plugin marketplace.

**Skills CLI ([skills.sh](https://skills.sh)).** Install the bundled Rippit skills into Claude Code, Cursor, Codex, and other compatible agents:

```sh
npx skills add adtribute/rippit-plugin
```

**Agent Plugins compatible clients.** Point any client supporting the [Agent Plugins](https://agent-plugins.org/specification) standard at this repository (`plugin.json`, `mcp.json`, and `skills/`).

**Any other MCP client.** Point it at the server directly:

```json
{ "mcpServers": { "rippit": { "type": "http", "url": "https://mcp.rippit.com/mcp" } } }
```

## Authentication

The server is remote and authenticates with OAuth 2.1. On first use your client opens a browser window to authorize against your Rippit workspace, and the agent then acts as you, seeing exactly the data your Rippit account can see.

There are no API keys or tokens to configure, and this repository holds no secrets. A Rippit account is required.

## Creating a Rippit account

Signing in needs a Rippit account. If you don't have one, or sign-in fails, or `https://mcp.rippit.com/mcp` answers `401 Unauthorized` and no browser window opens, set up an account first:

1. Create an account at [app.rippit.com/signup](https://app.rippit.com/signup).
2. Reconnect the Rippit MCP server in your AI tool. In Claude Code, run `/mcp` and pick `rippit`. In other tools, restart or reconnect the server.
3. When the browser window opens, sign in with the account you just created.

If you are an agent setting this up for someone: a `401` before sign-in means they aren't signed in yet. Tell them they need a Rippit account, send them the signup link, and once they say they're done, reconnect the server so they can finish signing in.

## Skills

Ask a question in your own words, or select a workflow below to see how it works. The available data and actions depend on your Rippit access and the tools connected to your client. You can review results in chat without connecting Slack or a scheduler.

| Skill | What it does |
| --- | --- |
| [`rippit-win-loss-analysis`](skills/rippit-win-loss-analysis/SKILL.md) | Compare won and lost deals against buyer quotes, CRM reasons and deal value. |
| [`rippit-renewal-risk-watch`](skills/rippit-renewal-risk-watch/SKILL.md) | Rank accounts with churn or downgrade signals and show the evidence for each. |
| [`rippit-competitor-threat-alert`](skills/rippit-competitor-threat-alert/SKILL.md) | Find customers evaluating alternatives and the reasons they give. |
| [`rippit-churn-risk-bug-watch`](skills/rippit-churn-risk-bug-watch/SKILL.md) | Prioritize reported bugs by affected accounts, blocked work and revenue. |
| [`rippit-feature-gap-analysis`](skills/rippit-feature-gap-analysis/SKILL.md) | Rank missing capabilities by customer impact and deals at stake. |
| [`rippit-launch-feedback`](skills/rippit-launch-feedback/SKILL.md) | Track praise, confusion, friction and bugs after a launch. |
| [`rippit-voice-of-customer-monitor`](skills/rippit-voice-of-customer-monitor/SKILL.md) | Collect verified customer phrases by theme and audience for messaging research. |
| [`rippit-double-click`](skills/rippit-double-click/SKILL.md) | Drill into progressively smaller subsets of tickets when explicitly requested. |
| [`rippit-escalation-finder`](skills/rippit-escalation-finder/SKILL.md) | Identify unresolved cases at risk of escalation and draft a Slack digest. |
| [`rippit-qa-program-revamp`](skills/rippit-qa-program-revamp/SKILL.md) | Build a QA program around contact reasons, avoidable issues and resolution. |
| [`rippit-chatbot-analysis`](skills/rippit-chatbot-analysis/SKILL.md) | Compare bot-only conversations with handoffs and prioritize gaps in help content. |
| [`rippit-support-shoutouts`](skills/rippit-support-shoutouts/SKILL.md) | Highlight exceptional service with verified quotes and draft a team shout-out. |
| [`rippit-aeo-seo-optimization`](skills/rippit-aeo-seo-optimization/SKILL.md) | Plan and draft search content based on real customer questions. |
| [`rippit-tool-bakeoff`](skills/rippit-tool-bakeoff/SKILL.md) | Compare how Rippit and another tool answer the same question. |

## License

MIT. See [LICENSE](LICENSE). The license covers the contents of this repository, not the Rippit service, which is governed by its own [terms of service](https://rippit.com/terms-of-service) and [privacy policy](https://rippit.com/privacy-policy).
