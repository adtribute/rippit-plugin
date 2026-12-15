---
name: rippit-escalation-finder
description: >-
  Detect brewing escalations in a Rippit customer's support tickets — conversations
  at risk of turning into legal action, a public/social-media blow-up, or an exec/board
  complaint — and deliver the top examples as a ready-to-post Slack update. Use this
  whenever the user asks to find, surface, monitor, or get ahead of escalations,
  "brewing" or "at-risk" or "about-to-blow-up" tickets, churn threats, legal/PR/exec
  risk in support, or wants a recurring escalation digest posted to Slack. Trigger even
  if the user only says something like "what support issues are about to blow up on us?"
  or "set up an escalation watch for a specific account". This runs against the Rippit MCP
  toolchain (list_data_sources, describe_table, create_worksheet, enrich_worksheet,
  get_enrich_status, then aggregate/read), so prefer it over ad-hoc querying for any
  escalation-detection request.
---

# Escalation Radar

Surface support conversations that are quietly turning into escalations — legal exposure,
a social-media flare-up, or a complaint headed for an executive's inbox — before they do.
The output is a tight, ranked Slack post of the most pressing examples, plus an optional
recurring automation.

The core idea: **the data already knows which tickets are unresolved and noisy; what it
doesn't know is which ones carry real escalation risk for *this specific company right
now*.** A web search grounds the run in what's currently combustible for the customer
(recent outages, regulatory heat, public complaints), and a fresh enrichment pass scores
each conversation against those vectors. Don't trust pre-existing "churn risk" style
columns to do this — they're inconsistent across customers and weren't built for this
question. Build the judgment fresh.

## When NOT to over-engineer

If the user just wants a count or a simple distribution ("how many unresolved tickets this
week"), that's a plain `aggregate_table` call, not this skill. This skill earns its weight
when the user wants *which specific conversations are dangerous and why* — a ranked,
human-readable shortlist with evidence.

---

## Workflow

Run these in order. Confirm with the user at the two marked checkpoints — don't barrel
through them, because a wrong status filter or a wrong company guess silently corrupts
everything downstream.

### Step 1 — Identify the customer (the company whose tickets these are)

Call `list_data_sources`. In the common case there is one obvious support-cases table; use
it. If several tables exist, pick the one that holds support conversations (look for
columns like contact reason, status, sentiment, conversation summary) and, if it's
genuinely ambiguous, ask the user which table.

Determine **which company this data belongs to** — i.e. the Rippit customer. This is NOT a
per-row "requester's employer"; every row is the customer's own support traffic. Infer the
company from the table name and from `describe_table` content — product-area values, case
origins, and competitor mentions usually name the company outright (e.g. product areas like
"[Fintech Company] Card", "[Fintech Company] Dashboard" → the company is that Fintech
Company). If you cannot infer it confidently,
ask the user: "Which company's support data is this?"

### Step 2 — Ground the run in the company's current risk surface (web search)

Use `web_search` if available with public company and product names only. If unavailable,
use the generic categories below and say that recent events haven't been checked.
Look for events that could explain an increase in escalation risk this month.

- recent outages, incidents, or degraded-service reports
- regulatory actions, investigations, lawsuits, or compliance scrutiny
- public complaints, viral threads, BBB/Trustpilot/Reddit/X flare-ups, press
- anything sector-specific that raises the stakes of a mishandled ticket (for a fintech:
  frozen funds, account closures, fraud liability, KYC lockouts; for a marketplace:
  refunds, safety; etc.)

Synthesize this into a short list of **escalation vectors** that are live for this company
right now. You'll feed these into the enrichment in Step 5. Keep the synthesis honest: if
the search turns up little, say so and fall back to generic high-severity vectors (legal
threat, public/social threat, executive escalation, regulatory) rather than inventing
company-specific drama.

### Step 3 — Choose filters and transcript IDs

Call `describe_table` to find the following fields.

1. **A signal-strength / interest column**, if one exists — something that flags whether a
   conversation is substantive vs. noise (e.g. an "Interest Level" column with values like
   low / moderate / high / very high / ignore). Use it to drop noise before enriching, so
   you don't pay to score auto-replies and empty tickets. If no such column exists, skip
   this filter.
2. **A status column** indicating whether the issue is open/closed/solved/pending/etc.
   Identify its distinct values.

Also note the **recency column** (a last-activity / last-seen / updated datetime) for the
7-day window, and the **id columns** (`ticket_sid` / `external_id`) for later quoting via
`read_conversations`.

### Step 4 — CHECKPOINT 1: confirm the unresolved filter, then build the worksheet

"Unresolved" varies by customer, so confirm before filtering. Default definition:

- **status NOT in the closed set** — closed/solved/merged and their variants (e.g. "Closed",
  "Solved", "Merged", "Closed - No Action Required", "Solved - No Response From Customer").
  List the exact statuses you're treating as resolved and ask the user to confirm or adjust.
- **recency within the last 7 days** on the last-activity column.
- **(optional)** signal-strength not in the ignore/low bucket, if that column exists.

State the filter in plain language, get a yes, then `create_worksheet` on that slice. Title
it like `Escalation Radar — <Company> — <date>`. Omit `columnIds` to retain transcript references.
Count matching rows with `aggregate_table` before copying. Above 10,000 rows,
agree on a narrower window or a `sampleRows` sample and label the coverage.
Wait for the worksheet count to match the expected copy before enriching.

### Step 5 — Enrich: escalation vectors + a composite score (ONE call)

Cost scales with rows, not columns, so batch **all** of these into a single
`enrich_worksheet` call. Each row's judgment is made against the full conversation
transcript. Create:

1. **Escalation vector** — `enum`, `multi: true`. Values tuned to what Step 2 surfaced, but
   always include the four base vectors plus a catch-all:
   `["legal_threat", "social_media_threat", "executive_escalation", "regulatory_complaint",
   "<company-specific vector(s) from web search>", "none"]`.
   Instruction: classify which escalation vector(s) this conversation shows real evidence
   of — an explicit or strongly implied threat to (a) take legal action / involve a lawyer,
   (b) go public / post on social / contact press, (c) escalate to an executive, named
   leader, or "your CEO", (d) file a regulatory/agency complaint (e.g. CFPB, FTC, state AG
   for a fintech). Return `none` when there's no real escalation signal — do not inflate
   ordinary frustration into a threat.
   **Critical — judge the customer's state, not the company's outbound messaging.** Many
   tickets contain the *company's own* automated notices (compliance/dunning/closure emails,
   "your account is at risk", "we require documentation by X"). A company telling a customer
   their account is at risk is NOT itself an escalation — the escalation is the *customer's*
   reaction to it. A vector requires evidence in the customer's own words/behavior. If the
   transcript is only the company's outbound notice with no customer distress yet, that's a
   lower-risk watch item, not a live escalation — lean toward `none` or a low score.

2. **Escalation score** — `integer` (1–10). Instruction: rate how likely this conversation
   is to become a real escalation if left alone, weighing: explicitness and credibility of
   any threat (an actual "I'm contacting my lawyer" >> generic anger); finality of tone
   (giving up / "done with you" / deadline given); unresolved duration and repeated contact;
   and stakes named in the ticket (contractual risk, money frozen, security/data exposure,
   business-blocking). 1 = routine, 10 = imminent and severe. Score on *escalation
   probability × blast radius*, NOT emotional volume — a calm, specific legal threat
   outranks an angry all-caps rant about a minor issue.

3. **Escalation rationale** — `string`. One sentence: why this score, naming the specific
   trigger. This is what makes the Slack post credible and skimmable.

4. **Money-quote** — `string`. The single most telling verbatim line (≤25 words) spoken by
   the **customer** (never the agent, and never the company's automated/system text) that
   captures the risk — ideally a threat, ultimatum, or stark statement of harm. Verbatim, no
   paraphrasing. Return an empty string if the customer said nothing notable (e.g. the ticket
   is only an outbound company notice). Used directly in the Slack post, so a wrong
   attribution here is highly visible.

Poll `get_enrich_status` with both `worksheetId` and `jobId` while `done` is false.
Only proceed on `status: finished`. On failure or unknown status, report the job ID and
any error. Use the returned column IDs for queries.

### Step 6 — Rank and pull the top examples

`aggregate_table` / `read_table` over the worksheet, ordered by escalation score descending,
excluding `none` via `NOT IN` on the vector array. Take up to ten qualifying rows.
Pull the ID, vectors, score, rationale, quote, contact reason, status and recency.
Use `read_conversations` with up to 10 `shortIds` (ticket_sid) or `externalIds`
(external_id) to check exact wording and speaker. Keep only verified customer quotes.
Use the returned conversation link when available and otherwise cite the ticket ID.

Sanity-check the ranking by eye: if the top item is obviously mis-scored — e.g. it's just the
company's own compliance email with no customer reaction — drop it or note it rather than
laundering it into the post.

### Step 7 — Format the Slack post, show it in chat, then test in DM (CHECKPOINT 2)

Compose a Slack-ready post and **show it in the chat first** — do not post anything yet.
Include a short headline, ranked cases, one verified quote per case and links where available.

```
:rotating_light: *Escalation Radar — <Company>* — <N> conversations brewing toward escalation
_Unresolved tickets, last 7 days · <M> substantive conversations scanned · ranked by escalation risk_

<one line on what's currently combustible from the web search — the dominant vector, if notable>

*1. <contact reason>* — <vector emoji + label> · <X>/10 · _<status>_
<one-sentence rationale naming the specific trigger>
> "<verbatim customer money-quote>"
<https://<conversation link>|Open case <case number> →>

*2. …*

_<short closing line>. Generated with Rippit._
```

Notes on format:
- Highest score first; lead with the single most urgent item implicitly via ordering.
- Link each item when Step 6 returned a real link. Never invent a link.
- A worksheet link is optional; offer it but don't force it (users often want a clean
  conversation-only post). If included, put a single scoped-worksheet link at the very end.
  To make one, `create_worksheet` from the enriched worksheet filtered to just the featured
  ticket ids, and link its `url`.
- Use a small, consistent set of vector emoji (e.g. :balance_scale: legal, :ice_cube: frozen
  funds, :arrow_up: exec, :rotating_light: fraud/severe) so the post is scannable.

Then ask the user, in chat: any refinements (threshold, count, drop a vector, reword)? And —
following the shoutout skill's guardrail — **offer to send the draft to the user's own Slack
DM first** so they can see exactly how it renders before anyone else does.
Send only after they approve the DM and you can verify the recipient.
For a shared post, confirm the exact destination, message and mentions with the user
before sending. If Slack isn't connected, leave the draft in chat.

### Step 8 — Offer the recurring automation

Offer to repeat the analysis with the same status filter, threshold and example count.
If scheduling is available, confirm the cadence, time zone and destination before
creating anything. Default to a draft for review. Do not send automatically without
explicit authorization for recurring delivery. Otherwise provide instructions for a rerun.

---

## Output discipline

- Lead with the most urgent finding, give its scope and back it with a verified quote.
- Never fabricate a quote, a score, or a web-search finding. If a step turns up little,
  say so plainly — a forced "everything's on fire" digest destroys trust the first time a
  reader clicks through and finds a routine ticket.
- Keep drafts in chat until the user approves delivery.
