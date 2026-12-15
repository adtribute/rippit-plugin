---
name: rippit-qa-program-revamp
description: >-
  Build and run a repeatable "ticket-insights" QA program that measures something
  meaningful on EVERY support ticket — contact reason, root cause, avoidability,
  resolution quality, product signal, and churn/at-risk — instead of just scoring
  agents. Use this whenever the user wants to redesign, rebuild, or stand up a QA
  or support-analytics program; shift QA from agent scorecards to ticket/insight
  focus; systematically tag, classify, or score every ticket; find contact
  drivers, avoidable volume, product feedback, or at-risk accounts from support
  conversations; or set up a recurring support-insights readout. Trigger even if
  the user doesn't say "QA" — e.g. "what should we measure on every ticket",
  "turn our support tickets into insights", "find what's driving contacts",
  "which tickets put revenue at risk". Works with ANY helpdesk or conversation
  data source and ANY set of connectors; do not assume a specific integration.
---

# Ticket-Insights Program Builder

Help the user design and run a QA/support-analytics program organized around the
**ticket**, not the agent. The old model asks "did the agent follow the rubric?"
This model asks, on every ticket: *why did this contact exist, was it preventable,
did the customer actually get helped, and what does it tell the rest of the
business?* Agent quality falls out as a lightweight byproduct.

You are acting as a **thought partner**, not an order-taker. Push back on vague or
over-broad goals, help the user sharpen them, and make sure every measure ladders
up to a decision someone can own. A measure nobody will act on is noise — cut it.

This skill is **integration-agnostic**. It assumes nothing about which helpdesk,
CRM, or connectors exist. You will discover what's available at runtime and adapt.

## The core idea: measure a causal chain, not a topic list

A strong per-ticket schema follows a chain, because one enrichment pass then feeds
many different questions:

**contact reason → root cause → avoidable? → resolution outcome → product signal → customer risk**

- Volume-reduction questions read *reason, root cause, avoidable*.
- Resolution-quality questions read *outcome, effort*.
- Product questions read *product signal, product area*.
- Revenue-risk questions read *sentiment, churn/escalation risk*.

Design around this chain and you avoid the classic failure mode of tagging surface
topics that look tidy but drive no action.

## Workflow

Follow these steps in order. Use a task list to track them. Don't skip the
elicitation step (Step 2) — getting the goals right is the whole game.

### Step 1 — Discover the data and connectors (before asking anything heavy)

Ground the conversation in what actually exists so your questions are concrete.

1. List the available source-of-truth data tables / conversation sources (e.g. a
   Rippit-style `list_data_sources`, a data-warehouse connector, an uploaded
   export). Inspect the relevant ticket table with `describe_table` in Rippit to
   see what's already captured (status, timestamps, channel, subject, agent) vs.
   what must be derived from transcripts.
2. Take stock of **other connectors available in this session**. Discover tools
   that could supply business context.
   CRM/Salesforce/HubSpot (account value, ARR, tier), help center (docs to
   reconcile against), Slack/email (escalations), product analytics. You will use
   these later to enrich and to size at-risk tickets.
3. If no ticket data is reachable at all, say so plainly and offer paths: connect a
   helpdesk/warehouse connector, or upload an export. Don't fabricate data.

Report back briefly: what data you found, roughly how much (row count / date
range), and which connectors could add business context.

### Step 2 — Elicit goals and focus areas (REQUIRED, use a structured question)

Do not design the program from assumptions. Use structured questions if available, otherwise
ask in chat. Include both questions below.

1. **What do they want to measure in the new program?** Offer the common goals as
   selectable options (they can pick several), and make clear these drive which
   columns get built:
   - Cut contact volume (reason, root cause, avoidability)
   - Improve resolution quality (outcome, effort, reopens)
   - Surface product/feature signal (bugs, requests, friction, doc gaps)
   - Protect at-risk revenue (frustration, churn/escalation signals)
   - Agent coaching (kept as a byproduct)
2. **Is there a particular area they want to focus on that you haven't asked
   about?** Leave explicit room for a custom answer — a specific product line,
   channel, customer segment, language, compliance concern, a known pain point,
   or a metric unique to their business. This catches the thing your menu missed.

Also worth clarifying when ambiguous: who consumes the insights (support/QA lead,
cross-functional, execs) and whether agent performance should be dropped entirely,
kept as a byproduct, or deferred.

Then reflect their answers back with a short POV: which goals are cheap to serve
together, where you'd push back, and what you recommend leading with. If they
picked everything, note that the same core measures serve all of it but the
program needs one clear lead metric and owner to avoid becoming a dashboard nobody
opens.

### Step 3 — Design the measurement schema

Translate their goals into a concrete set of per-ticket measures along the causal
chain. Start from the default set below and **adapt**: drop measures for goals they
didn't pick, and add measures for the focus area they named in Step 2. For each
measure, note the goal it serves and the owner who'd act on it.

Default measure set (adapt freely):

| Measure | Type | Serves |
|---|---|---|
| Contact reason (L1) | fixed categories | volume, product |
| Contact reason (L2) | free / open-ended, clustered | volume, product |
| Root cause type | bug / limitation / knowledge gap / UX / working-as-intended / external | volume |
| Avoidable | self-service / product fix / proactive comms / not avoidable | volume |
| Resolution outcome | resolved / workaround / escalated / awaiting / unresolved | resolution |
| Customer effort | low / med / high | resolution |
| Repeat / recurring signal | first-time / recurring / systemic | volume, resolution |
| Product signal type | bug / feature request / usability / docs gap / none | product |
| Product / feature area | open-ended, ~10–15 clusters | product routing |
| Customer sentiment | positive / neutral / frustrated / angry-at-risk | risk |
| Churn / escalation risk | none / low / elevated / high | risk |
| Agent handling quality | strong / adequate / needs-improvement (byproduct) | coaching |
| One-line issue summary | free text | readout fuel |
| Customer account/company | free text, extracted from transcript | risk sizing |

For every enum, include a catch-all ("unknown"/"unclear") so rows the model can't
judge don't get forced into a real bucket. Write instructions assuming the model
reads the FULL transcript — root cause, whether it was truly resolved, and how the
customer reacted live in the conversation, not the subject line.

Show the user the proposed schema and get a quick thumbs-up before running.

### Step 4 — Validate on a small sample first

Use the [Rippit worksheet checks](../rippit/SKILL.md) if available. Draw a
representative random sample of 50–75 tickets with `sampleRows`. Inspect
examples to propose open-ended labels. Merge synonyms, then supply explicit
`enum` values including an unknown option. Wait for the expected row count
before calling `enrich_worksheet`. Batch related measures together.

For the pilot and full run, poll `get_enrich_status` with `worksheetId`
and `jobId`. Require `status: finished` and check filled counts before using the
output. If a job fails, stops, times out or has unknown status, report the gap
and withhold the affected conclusions. Inspect distributions and verify examples
against `read_conversations`. Refine ambiguous categories in the pilot.

Show pilot results and limitations. Confirm the source and window for the full run.

### Step 5 — Run at scale

Count eligible rows with `aggregate_table`. Each `create_worksheet` copy
holds at most 10,000 rows. Partition larger runs by non-overlapping filters,
reconcile counts to the original population and reuse the pilot's labels.
Run the validated `enrich_worksheet` batch and status checks on each slice.
If sampling is agreed instead, label estimates and show the sample size.
Aggregate counts across slices before calculating percentages.

### Step 6 — Connect business context (esp. for at-risk sizing)

If protecting revenue is a goal, size the at-risk tickets by account value using
whatever is reachable — this is where the connector discovery from Step 1 pays off:

- If a CRM/warehouse carries account value/ARR/tier keyed by account or domain,
  extract each ticket's account (from metadata if present, else from the
  transcript) and join to it.
- Deduplicate by account before summing ARR. Distinguish exposure from
  predicted loss. Exclude uncertain matches and report their count.
- Be honest about coverage. Report matched exposure as a **floor**, name what
  couldn't be matched, and recommend the connection that would close the gap
  (e.g. connect the CRM directly, or map a company ID).

If no business-context source exists, still deliver the at-risk *queue* (accounts
+ issue + risk level) and note that value-sizing needs a CRM connection.

### Step 7 — Deliver the report

Lead with the finding that most affects the chosen decision. Show eligible
and scored counts, time window, missing data, rates and sample limits. Include
verified examples, exact worksheet links and 2–4 actions with owners. Keep the
report in chat until the user approves the content, audience and destination.

### Step 8 — Offer a recurring Rippit pipeline

Suggest a cadence suited to ticket volume. If requested, follow the
[pipeline steps](../rippit/SKILL.md) when available. Score new tickets on the
live source with the validated rubric. Compare like periods and track taxonomy
versions so changing labels cannot masquerade as a trend. Roll up one digest
per period and route urgent accounts separately if agreed.

Use `edit_pipeline` to draft without any sends or external writes. Run a small
`create_pipeline_test` and check `get_pipeline_test` for errors and skipped
steps. Tests can send or write once per row. Verify the destination and row
count and get explicit approval before any external test action. Present
`get_pipeline_cost_estimate` where available or observed test spend, recipients,
cadence and timezone. Require explicit activation approval before `commit_pipeline`.
If pipeline tools are unavailable, provide a repeatable plan and say what remains
unscheduled.

## Principles

- **Adapt, don't impose.** The default schema is a starting point; the user's goals
  and the named focus area from Step 2 should reshape it every time.
- **Every measure needs an owner.** If you can't name who acts on it, cut it.
- **Sample before you scale.** Cheap validation prevents an expensive wrong run.
- **Be honest about coverage and limits.** A floor with a named gap beats a
  confident number built on a shaky join.
- **Build toward a habit, not a one-time report.** The recurring, self-building
  cadence is where this becomes a program instead of an analysis.
