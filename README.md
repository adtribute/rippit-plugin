# Rippit plugin

Give your AI tool a data platform to work on.

[Rippit](https://rippit.com) connects to the tools your teams already use, including Gong, Salesforce, Zendesk, Intercom, and Snowflake, plus CSVs, files, and a bulk ingest API. Your AI tool describes a task once and Rippit applies it to every record, so you can analyze millions of rows instead of the handful that fit in a conversation. Sales, marketing, product, and CX teams use it to catch risk early, track competitor moves, find the product issues hitting key customers, and hear what customers say in their own words.

The plugin bundles workflow skills with a connection to the hosted Rippit MCP server. You need a Rippit account. [Sign up](https://app.rippit.com/signup) if you don't have one.

## What you can do with it

- **Analyze every record.** AI tables read every ticket, call, and document and turn unstructured text into structured columns: reasons, themes, risk scores, competitors mentioned.
- **Bring in any data.** Pre-built integrations, CSVs and files, the bulk ingest API, or targeted web content.
- **Slice the results.** Aggregate, pivot, and filter across millions of rows.
- **See the evidence.** Every finding links back to the rows behind it, so your AI tool can quote the exact ticket, call, or document.
- **Keep building.** Results are saved as tables in your Rippit workspace, so analysis builds over time instead of starting over in each chat.
- **Run it again.** When a job needs to run again, your AI tool can build a data pipeline that applies the same definitions every time.

## Try it

| Workflow | Example request |
| --- | --- |
| Win/loss analysis | Compare the CRM loss reason with what buyers said on calls for the deals we lost last quarter. |
| Competitive intelligence | Find the competitors buyers mentioned more often this month and what they preferred about each one. |
| Account monitoring | Draft a renewal risk digest for account owners and show me a sample before turning it on. |
| Product feedback | Rank the bugs blocking renewals and show how feedback changed after our launch. |
| Voice of the customer | Pull the words buyers use to describe the problem our product solves. |
| CSV analysis | Group the feedback in this CSV by root cause, with the number of rows analyzed and the examples behind the top three themes. |
| Customer support | Compare bot handoffs that end in a resolution with those that don't, and list the help articles that would close the gap. |
| AI search visibility | Find the buyer questions where AI assistants cite our competitors, and compare their sources with ours. |

A worksheet copies up to 10,000 rows at a time. For larger analyses, the skills guide your assistant to split the work or explain what it sampled. AI enrichment and model searches can [use credits](https://docs.rippit.com/billing).

[Pipelines](https://docs.rippit.com/pipelines/overview) keep running after you turn them on, and even a test can deliver real messages. The skills ask you to approve test sends and activation separately. Review the recipients, actions, and cost each time.

## Install

Choose one setup path. The plugin includes the MCP connection, so skip manual MCP setup after installing it to avoid duplicate tools.

### Claude and Cowork

Add **Rippit** from the plugin directory on the [plugins page](https://claude.ai/customize/plugins). If it isn't listed for your account, choose **Add > Add marketplace** and enter `https://github.com/adtribute/rippit-plugin`. Then open the plugin's page and connect Rippit under **Connectors**.

On Team and Enterprise plans an Owner adds the connector for the organization first. See [Claude admin setup](https://docs.rippit.com/clients/claude/admin) and [end user setup](https://docs.rippit.com/clients/claude/end-user).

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

### Other assistants

- **Codex and ChatGPT.** Search for **Rippit** under `/plugins` in the Codex CLI or in the ChatGPT plugin directory. See [Codex setup](https://docs.rippit.com/clients/codex) for the IDE extension and manual options.
- **Cursor.** Install Rippit from the [marketplace](https://cursor.com/marketplace) if available.
- **Grok Build.** Follow the [connection steps](https://docs.rippit.com/clients/grok-build) for MCP access, then install the skills separately.
- **Skills CLI.** `npx skills add adtribute/rippit-plugin` installs the workflows with the [Skills CLI](https://skills.sh/docs/cli). Connect the Rippit MCP server separately if it is missing.
- **Agent Plugins clients.** Point [Agent Plugins](https://agent-plugins.org/specification) clients at this repository. The portable package uses `plugin.json`, `mcp.json` and `skills/`.
- **MCP only.** Add `https://mcp.rippit.com/mcp` with Streamable HTTP. Clients that accept an `mcpServers` configuration can use this entry.

```json
{ "mcpServers": { "rippit": { "type": "http", "url": "https://mcp.rippit.com/mcp" } } }
```

## Sign in and verify

Authorize Rippit in your browser. OAuth uses your account's workspace permissions. You never need to paste credentials into chat.

If the server returns `401 Unauthorized` and no browser opens, [sign in or create a Rippit account](https://app.rippit.com/signup), then reconnect `rippit` in your client. In Claude, connect Rippit under **Connectors** on the plugin's page. In Claude Code, run `/mcp` and choose **Authenticate**. For other clients see [connection help](https://docs.rippit.com/mcp-server/overview).

Start a new session and ask **“Use Rippit to list my data sources.”** Which [tools](https://docs.rippit.com/mcp-server/tools) are available depends on your access and client.

## Data and privacy

The plugin is a set of Markdown skills and the address of the Rippit MCP server. It has no hooks, bundled server or background process, and it collects nothing itself. The `scripts/` and `.github/` folders hold this repository's validation checks. The plugin never runs them.

What leaves your assistant depends on the request.

| When | What is sent | Where |
| --- | --- | --- |
| Any Rippit request | The tool call and its arguments, under your OAuth sign-in | `mcp.rippit.com` |
| CSV analysis | The file you choose | Your Rippit workspace, through an upload card, the Rippit CLI or a one-time upload link to Rippit's storage on Amazon S3 |
| Public research you agree to | Search terms and public URLs. The skills keep private records and identifiers out of them. | Search and AI model providers, through Rippit's `web_search`, `web_fetch` and `agent_search` tools |
| Sharing a result you approve | The approved draft | The channel or document you name, through a connector you set up yourself or a Rippit pipeline action |

Rippit handles workspace data under its [privacy policy](https://rippit.com/privacy-policy). [MCP security](https://docs.rippit.com/security) covers authentication, access control and data handling.

## Support

- [Troubleshooting](https://docs.rippit.com/troubleshooting) covers sign-in problems, missing tools and failed calls.
- Email [help@rippit.com](mailto:help@rippit.com) for help with your account or data.
- Report a problem with a skill or this plugin in [GitHub issues](https://github.com/adtribute/rippit-plugin/issues).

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
