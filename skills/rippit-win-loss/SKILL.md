---
name: rippit-win-loss
description: >-
  Use Rippit for sales win/loss analysis. Connect closed CRM opportunities to calls,
  find buyer objections and decision criteria, compare wins and losses by segment
  or competitor, and explain gaps between CRM reasons and what buyers said.
---

# Explain wins and losses

Start with the sales decision the user wants to improve. Use the
[Rippit worksheet checks](../rippit/SKILL.md) when available.

## Establish the denominator

- Use `list_data_sources` and `describe_table` to find opportunities, stage
  history and calls. Confirm the close window, timezone, final stages, currency
  and treatment of renewals, reopened deals and no-decisions.
- Build one outcome per opportunity ID. Validate stage labels, deduplicate
  snapshots and reconcile closed totals with `aggregate_table`. Show wins
  divided by wins plus losses, with exclusions stated. Keep amount-weighted
  rates separate. Never multiply deal value by the number of calls.
- Match calls to deals by reliable opportunity keys and dates before close.
  Use existing joined sources when available. Otherwise group evidence by ID
  before combining with deals. Flag ambiguous matches, especially multiple
  open opportunities at one account. Show evidence coverage by outcome.
  With calls alone, report observed themes and avoid estimating win rate.

## Explain the decision

1. Sample both outcomes. Develop a short list of buyer criteria with an explicit
   unknown option. Keep the CRM reason separate from transcript evidence.
2. Count before `create_worksheet`. For more than 10,000 rows use disjoint
   slices or agree on a random sample. Wait for expected counts. Use
   `enrich_worksheet` to extract the buyer's stated blocker, alternatives,
   evidence of a resolved objection and a supporting line. Never infer a buyer
   objection from the seller's pitch alone.
3. Poll `get_enrich_status` until terminal. Require `status: finished` and
   check filled counts. Disclose failures or unknown coverage before drawing
   conclusions. Reconcile contradictory calls per deal and leave the primary
   reason unknown if evidence is weak.
4. Compare reason counts and shares within similar segments. Verify illustrative
   quotes and buyer attribution with `read_conversations`. Show one example
   where a similar objection was overcome if the data supports it.

Lead with the largest actionable difference, counts, missing evidence and a
recommended change to qualification, product or sales material. Include links
returned for the worksheets. Describe associations without claiming a cause.
