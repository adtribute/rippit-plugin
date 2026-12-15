---
name: rippit-account-monitor
description: >-
  Use Rippit to review customer accounts or set up a recurring account watch.
  Connect CRM ownership, renewal dates and usage to calls and tickets. Highlight
  new churn risks, expansion signals and next steps per account.
---

# Account watch

Confirm which accounts, time window, decision and owner matter. A one-time
review ends with the brief. For ongoing monitoring, use the
[Rippit pipeline steps](../rippit/SKILL.md) when available.

## Build a baseline

- Discover CRM, usage and conversation tables with `list_data_sources`.
  Use `describe_table` to confirm coverage, freshness, keys and timezone.
  Resolve account IDs before joining. Flag ambiguous subsidiaries, shared
  domains and unmatched rows. Keep one current owner, renewal date and
  value per account. State coverage for each signal.
- Compare a recent window with a comparable baseline. Distinguish a sync gap
  from falling usage. Separate explicit cancellation or expansion intent from
  unresolved blockers, ordinary complaints and speculation. Record the date,
  source ID, evidence and whether later activity resolved each issue.
- For transcript analysis, count first. Use `create_worksheet` with disjoint
  filters above 10,000 rows and verify all copies loaded. Run `enrich_worksheet`
  and poll `get_enrich_status`. Require `status: finished` and reconcile
  populated counts. Flag incomplete runs and withhold all-clear conclusions.
  Verify quotes with `read_conversations`.

Return one row per account with the change, supporting link or ID, impact,
owner and next action. Count account value once. Distinguish at-risk value
from predicted loss. Link the saved worksheets.

## Schedule only when requested

1. Confirm thresholds, lookback, timezone, cadence, channel and intended
   recipients. Group events by stable account ID. Suppress already reported
   events unless severity changes. Route only to confirmed owners. Keep
   unmatched owners out of automated sends. Describe how to handle stale data.
2. Inspect `list_pipelines` for an existing watch and `list_pipeline_tools` for
   permitted actions. Draft with `edit_pipeline` on live tables. If unavailable,
   deliver the configuration as a proposal and say that no watch is running.
3. Start with a read-only `create_pipeline_test` on a small sample and verify
   `get_pipeline_test` for errors, skipped steps and duplicate account rows.
   A test can send or write once per row. Require explicit approval before
   any external test action and verify its audience and row count.
4. Show sample output, test spend or `get_pipeline_cost_estimate` if available,
   actions, schedules and recipients. Get explicit activation approval before
   `commit_pipeline`. Verify with `get_pipeline` and return the exact URL.
   If a write times out, inspect state and disclose uncertainty before retrying.
