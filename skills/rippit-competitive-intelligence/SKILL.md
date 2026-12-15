---
name: rippit-competitive-intelligence
description: >-
  Use Rippit to analyze competitor mentions, switches, pricing objections and
  head-to-head evaluations in calls, tickets or reviews. Produce an evidence-based
  competitive brief or update a sales battlecard.
---

# Competitive intelligence

Agree on the product, competitor set, market, period and comparison period.
Use the [Rippit worksheet checks](../rippit/SKILL.md) when available.

1. Discover sources with `list_data_sources` and `describe_table`. Confirm
   whether the unit is a conversation, account or deal. Resolve aliases,
   spelling variants and ambiguous names using a sample. For discovery,
   include open-ended mentions so new rivals can surface.
2. Count eligible units for each period before filtering mentions. Filtering
   to competitor keywords changes the denominator and misses unnamed rivals.
   Use `create_worksheet` with disjoint slices above 10,000 rows or an
   explicitly labeled random sample. Wait for counts to reconcile.
3. Batch `enrich_worksheet` columns for canonical name, speaker, evidence,
   comparison criterion, buyer preference and outcome. Separate a seller
   naming a rival from a buyer evaluating, switching or choosing one.
   Use explicit enum labels with unknowns. Allow multiple rivals per record
   and keep the reason attached to the right rival.
4. Poll `get_enrich_status` and require `status: finished`. Report failed or
   unknown outcomes and verify populated counts before aggregating. Count
   each rival once per unit per period. Show mention rates and changes with
   both denominators. Shares can overlap. Mention frequency is not market share.
5. Verify quotes with `read_conversations`. If public checks are requested and
   available, use `web_search` and `web_fetch` on official pricing and product
   pages with public terms only. Date and cite the source. Separate reported
   perceptions from verified facts. Mark conflicting claims as unresolved.

Return a short comparison table with evidence, frequency, changes and a
recommended response per rival. Include exact worksheet links, any small
samples and a proposed battlecard edit. Keep customer identifiers and internal
links out of externally shareable copy.
