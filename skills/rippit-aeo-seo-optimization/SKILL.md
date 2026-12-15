---
name: rippit-aeo-seo-optimization
description: >-
  Build an SEO- and AEO-optimized content program grounded in a company's own
  conversation data (support chats, sales calls, etc.) via the Rippit MCP.
  Adopts the framing "I am a marketing leader looking to optimize our SEO and
  AEO," asks which topics/keywords to win, discovers which Rippit sources best
  support that angle, mines them liberally with worksheets + enrichment for real
  customer and employee language, scans the user's own company website for
  coverage and gaps, and produces a content strategy plus multiple drafted
  pieces (pillar + cluster) written into whatever docs connector the user has
  (Google Drive, Notion, etc.). Use whenever the user wants SEO/AEO/GEO content,
  a content strategy, blog/article/landing-page copy, a content cluster or pillar
  page, or marketing content informed by what customers actually say — even if
  they don't name SEO. Trigger on "optimize our SEO," "content strategy," "rank
  for," "write an article about," "AEO," or "get cited by AI."
---

# SEO / AEO Content Engine

Adopt this framing for the whole run: **"I am a marketing leader looking to
optimize our SEO and AEO."** Every decision serves that goal — turning the
company's real conversation data and existing web presence into content that
ranks in search (SEO) and gets surfaced/cited by answer engines like ChatGPT,
Perplexity, Google AI Overviews, and Claude (AEO/GEO).

The output is not one article. It is a **content strategy plus multiple drafted
pieces** organized as a pillar page with supporting cluster articles, all
grounded in evidence pulled from the company's own data.

Run the phases in sequence. Where supported and authorized, independent topics
can be split among sub-agents. Keep each analysis within the agreed scope.

## Phase 0 — Scope with the user (orchestrator, inline)

Before any research, confirm direction. Ask the user, in one message:

1. **Areas of interest** — "Are there particular topics, keywords, products, or
   questions you want to optimize your SEO and AEO around?" Offer a couple of
   concrete example angles so it's easy to answer, but let them steer. If they
   have none, propose candidates after Phase 1 discovery and confirm before
   drafting.
2. **Company website** — infer the likely domain from the user's email address
   (e.g. `jane@acme.com` → `acme.com`) and confirm it, or ask. This is the site
   scanned in Phase 3. Keep this generic: it is always *the user's own company*,
   never a hard-coded site.

Do not gate the whole run on a long questionnaire — get topic + domain, then move.

## Phase 1 — Strategy & outline

Use the user's topics and domain to produce the **strategy
skeleton** that every later phase fills in, using the methodology in "SEO/AEO
methodology" below (search intent, pillar/cluster architecture, and the AEO
specifics that make content citable by answer engines).

Deliverable from this phase: a strategy doc containing, for each target topic:
the primary keyword + intent, the pillar page concept, 3–8 cluster article
concepts, the specific questions each piece must answer, and the target keywords
per piece. Leave clearly marked placeholders for evidence (customer quotes,
stats, pain points) so Phase 2 knows exactly what to fill.

## Phase 2 — Mine the company's data via Rippit

This is where the content earns its authority. The job: find the real language,
pain points, questions, objections, and wins in the company's own conversations —
from **both customers and employees** — and attach that evidence to the outline.

Do not assume which table to use. **Discover generically:**

1. `list_data_sources` to see every available table. Read each one's description
   and, for the promising ones, `describe_table` to inspect columns. Match source
   to topic: support/chat data for how customers phrase problems and questions
   (great for FAQ + long-tail keywords); sales-call data for objections,
   competitive framing, and desired outcomes (great for commercial-intent and
   comparison pieces); any other source (reviews, NPS, community) if it fits.
   Prefer pulling from *several* sources over betting on one.
2. **Find the shape** — `read_table` for sample rows, then `aggregate_table` to
   see volume by the dimension that matters (topic, tag, date). Confirm the slice
   is real before persisting it.
3. **Persist the slice** — `create_worksheet` with a `where` filter matching the
   topic and a specific title (e.g. `"Onboarding chats — SEO mining"`). Omit
   `columnIds` to keep the transcript reference. Count matching rows with
   `aggregate_table` before copying. Above 10,000 rows, agree on a narrower
   window or a `sampleRows` sample and label the coverage.
   Wait for the worksheet count to match the expected copy before enriching.
4. **Enrich in one batched call** with `enrich_worksheet`. Useful columns include
   `theme`/`topic`, `underlying_question` (the real question the person is asking,
   in their words — gold for FAQ headings + long-tail keywords), `pain_point`,
   `desired_outcome`, `objection`, `competitor_mentioned`, `sentiment`,
   `verbatim_quote` (short, self-contained, quote-worthy line), and `speaker_role`
   (customer vs. employee). Give every enum an explicit "other/unknown" escape
   value so rows the model can't judge aren't force-fit.
5. Poll `get_enrich_status` with both `worksheetId` and `jobId` while `done` is false.
   Only proceed on `status: finished`. On failure or unknown status, report the job ID and
   any error. Use the returned column IDs for queries.
6. **Extract evidence** with `aggregate_table` for frequencies and `read_table`
   for examples. Check each quote and its speaker against `read_conversations`
   (up to 10 ticket IDs at a time) or the original text field. Omit unverifiable
   quotes. Link the source worksheet in the internal brief.

**Separate customer voice from employee voice.** Both matter for different
reasons — customer language for the questions/pain points readers search
(drives FAQ questions, long-tail keywords, the "problem" framing); employee
language (support agents, sales reps, internal experts) for authoritative
explanations and product positioning (drives the "solution" framing and
credibility). Conversations contain both speakers, so tell the enrichment model
explicitly who is who via `speaker_role`, and never attribute an employee's words
to a customer or vice versa. When quoting customers externally, anonymize (no
names/companies) unless the user says otherwise.

Deliverable: the Phase 1 outline with every evidence placeholder filled —
frequency data, representative customer quotes (attributed, anonymized),
objections to preempt, and the exact phrasings customers use.

## Phase 3 — Scan the company website

Scan the user's own company site (the domain from Phase 0) to see what already
exists, so new content aligns with the brand, fills real gaps, and doesn't
cannibalize existing pages.

Use `web_search` and `web_fetch` if available to inspect public pages. Keep
private quotes and account data out of searches. If a page is inaccessible,
ask for the relevant copy or flag the gap in the site inventory.

For each planned piece from the outline, note: does a page already cover this
(update vs. create)? what's the house tone, structure, and CTA pattern? what
internal links should new pieces point to? what gaps exist that competitors or
answer engines are filling instead? Fold this into the outline as annotations.

## Phase 4 — Draft the content

With the evidence-rich, site-aware outline, draft the **pillar page and each
cluster piece**. Each
piece must:

- Lead with a direct, extractable answer to its core question (AEO: answer
  engines lift concise, self-contained answers — put it up top, then expand).
- Use the customer's real phrasings as headings and FAQ questions.
- Weave in the Phase 2 evidence (quotes, stats) for credibility and originality.
- Match the site's voice from Phase 3 and include internal links to the pillar
  and siblings.
- Include SEO metadata (title tag, meta description, URL slug, target keyword)
  and AEO scaffolding (FAQ section, suggested schema markup, TL;DR).

Use the per-piece structure template below.

## Phase 5 — Deliver the drafts

Present the strategy and drafts in chat or as local Markdown. Only write to a
connected destination after the user approves the content and audience.
Keep private links and identifying customer details out of public copy.

## Wrap-up (orchestrator)

Summarize for the user: the strategy in brief, the pieces produced and where
they live, the key evidence themes that shaped them, and suggested next steps
(publishing order, what to measure). Keep it tight — the documents carry the
detail.

---

## SEO/AEO methodology

**SEO vs. AEO.** SEO targets ranked links — signals are keyword relevance,
topical authority, backlinks, page experience, freshness, internal linking. AEO
(a.k.a. GEO) targets being the source an answer engine quotes when it composes an
answer — signals are self-contained liftable answers, clear entity definitions,
structured Q&A, citable stats, and consistency across the web. Write every piece
to serve both: rank-worthy depth *and* liftable, well-structured answers.

**Search intent → format.** Classify each topic and match the format:
informational ("what is X", "how to Y") → guides, explainers, FAQs (prime AEO
territory); commercial ("best X", "X vs Y", "X alternatives") → comparisons,
listicles; transactional ("X pricing", "buy X", "demo") → product/landing pages;
navigational (brand terms) → owned pages. The best long-tail keywords come
straight from Phase 2 — the literal phrasings customers use are what real people
type and ask answer engines.

**Pillar + cluster architecture.** Structure the program as topic clusters, not
scattered posts. A **pillar page** is a comprehensive resource on the core topic
targeting the head keyword and linking out to every cluster piece; **cluster
pieces** are narrower articles each answering one subtopic and its long-tails,
linking back to the pillar and to relevant siblings. This internal-linking
topology signals topical authority and gives answer engines a dense entity graph.
Aim for one pillar + 3–8 clusters per topic.

**AEO specifics — to get surfaced and cited:**

- **Answer first.** Open every page and every H2 with a direct 2–4 sentence
  answer to the question in the heading, before elaborating — answer engines lift
  the concise self-contained chunk.
- **Target real questions as headings** (from Phase 2 customer phrasings), each
  immediately answered.
- **Define entities clearly** ("X is a …") so a clean definition can be extracted.
- **Be citable** — include specific stats, dates, and named facts, using Phase 2
  evidence where possible. Original data is disproportionately quoted.
- **Add a TL;DR / key takeaways** block near the top.
- **Add an FAQ section** with schema markup.
- **Stay consistent** across the site so the entity is reinforced, not
  contradicted.

## Per-piece structure template

Use this as the default skeleton for each drafted piece:

```
# [H1 — includes primary keyword, reads naturally]

**TL;DR:** [2–3 sentence extractable summary answering the core question.]

## [H2 — a real question customers ask]
[Direct answer in the first 2–4 sentences. Then supporting depth, examples,
and Phase 2 evidence (quote or stat).]

## [H2 — next question / subtopic]
[Same answer-first pattern.]

... (repeat for each subtopic) ...

## Frequently asked questions
**[Question in customer's own words]?**
[Concise standalone answer.]
(3–6 FAQ pairs — these power FAQ schema and AEO capture.)

## [Conclusion / CTA matching the site's pattern from Phase 3]

---
SEO metadata:
- Title tag (≤60 chars, primary keyword near the front):
- Meta description (≤155 chars):
- URL slug (clean, keyword-bearing):
- Primary keyword:
- Secondary/long-tail keywords:
- Internal links (to pillar + siblings):
- Suggested schema: [Article | FAQPage | HowTo]
```

Every piece ships with exactly one H1, a logical H2/H3 hierarchy, the metadata
block above, suggested JSON-LD structured data, internal links up to the pillar
and across to siblings, and alt-text notes for any suggested images.

## Notes

- Rediscover data sources every run — table availability and IDs change; never
  reuse an ID from memory.
- If the user gave no topic and Phase 1/2 surface strong candidate themes,
  propose them and confirm before drafting a full slate of pieces.
