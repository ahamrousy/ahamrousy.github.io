# SEO / AEO / GEO master plan — ahmedamrousy.com

**Owner:** Ahmed Amrousy · **Baseline measured:** 6 December 2026 · **Source:** Google Search
Console (`sc-domain:ahmedamrousy.com`), 30 days to 6 Dec 2026, read via Windsor.

This is the single task tracker. It does **not** duplicate the twelve documents already in
`docs/strategy/`, the two audits in `reports/`, or the three datasets in `research/` — those hold
the standing strategy and the question and competitor databases. This file holds what is wrong
right now, who it belongs to, and whether it has been verified fixed.

---

## 1. Executive summary

**The site is not technically broken, and more technical work will not move it.** Three audits have
now confirmed clean indexation, valid schema on every page, zero broken links, 100/100 on
accessibility, best practices and SEO, and reciprocal bilingual hreflang across 78 URLs. That work
is done.

**Growth is real and fast.** In the 26 days since the last baseline:

| Metric | 10 Nov | 6 Dec | Change |
|---|---|---|---|
| Impressions | 32 | **184** | ×5.75 |
| Clicks | 2 | **11** | ×5.5 |
| Distinct queries | 2 | **10** | ×5 |
| Countries | 13 | **40** | ×3 |
| Pages surfacing | 18 | **32** | ×1.8 |

**But the shape of that growth is the whole problem.** Every commercial query the site is now
eligible for ranks between position 63 and 97:

| Query | Impressions | Position |
|---|---|---|
| generative ai for business ksa | 7 | **89.6** |
| ai for hr workshop riyadh | 6 | **97.2** |
| ai strategy session for business | 3 | **89.7** |
| ai consultant egypt | 1 | **89** |
| ai for business training egypt | 1 | **91** |
| ai consultancy egypt | 1 | **84** |
| كورسات ai في مصر | 1 | **66** |
| corporate training alexandria | 1 | **63** |

Position 85 is not a content problem. Pages that rank 85 are indexed, relevant and understood —
they are simply outweighed. The only queries where the site wins are ones with no competition:
`pocab` (6.8), `ahmad amroush` (1.0), and the brand itself.

**Diagnosis, unchanged across three audits but now proven rather than inferred: the constraint is
off-site authority, not on-site quality.** The priorities below are weighted accordingly — the
Critical and High blocks are mostly not code.

**One reversal.** The previous roadmap's P1 was a new `/method/pocab/` page. The data now shows
`pocab` is already split between two pages (`/insights/pocab-vs-gcse-f` at 6.25 and `/method` at
7.33). A third page would make a two-way cannibalisation three-way. Task T-01 consolidates instead.

---

## 1a. December baseline — measured 17 December 2026

Source: Search Console via Windsor, 30 days to 17 Dec. **This is the baseline to measure against.**

| Metric | 10 Nov | 7 Dec | **17 Dec** |
|---|---|---|---|
| Impressions | 32 | 184 | **267** |
| Clicks | 2 | 11 | **18** |
| Distinct queries | 2 | 10 | **13** |
| Countries | 13 | 40 | **49** |
| Domain Rating | — | 0 | **0** |
| Copilot citations | — | 0 | 0 |

### Egypt works; the Gulf does not

| Country | Impressions | Clicks | Avg position |
|---|---|---|---|
| **Egypt** | 117 | **17** | 18.1 |
| United States | 28 | 0 | 11.3 |
| **Saudi Arabia** | 18 | 0 | **67.1** |
| UAE | 11 | 0 | 41.2 |
| United Kingdom | 9 | 0 | 41.7 |
| Kuwait | 4 | 0 | 39.5 |

Egypt converts at **14.5%** (17 clicks on 117 impressions). Where the site ranks, people click — so
titles and descriptions are not the problem. The Gulf geo pages are indexed and eligible but buried
behind LEORON (DR 50) and GLOMACS (DR 37).

### Queries that moved without a single new link

| Query | 7 Dec | 17 Dec |
|---|---|---|
| ai for business training egypt | 2 impr @ 85.5 | **11 impr @ 51.7** |
| corporate training alexandria | 2 @ 53.5 | **10 @ 42.1** |
| pocab | 10 @ 6.8 | **29 @ 7.9** |
| generative ai for business ksa | 7 @ 89.6 | 7 @ 89.6 |
| ai for hr workshop riyadh | 6 @ 97.2 | 5 @ 97.4 |

New this period: `منوفا` (Arabic brand search) at position 10, `ai marketing automation mena`,
`customised training mena`.

**The nuance this adds to the diagnosis.** Two queries climbed substantially with DR still at 0 —
one by 34 positions. Google is growing confident in a maturing site independently of backlinks. But
the climb stops at 42-97: nothing reaches page one except uncontested terms. Both things are true,
and the ceiling is still link-bound.

### Open anomaly

`pocab`: 29 impressions, position 7.9, **zero clicks** — while Egypt converts at 14.5% overall.
Either the average masks a wide spread, or SERP features are taking the clicks. Needs a manual look
at the live SERP.

## 2. Team structure

Ten specialist roles, as briefed. In practice one operator works the backlog; the roles define
whose lens each task is judged by, and they are named in the Specialist column so nothing falls
between seats.

| # | Role | Standing brief on this site |
|---|---|---|
| 1 | Technical SEO Director | Holds the line. Audits are clean — defend that, do not re-litigate it |
| 2 | On-Page SEO | Cannibalisation, titles, internal links, intent match per URL |
| 3 | Semantic / Topical Authority | Topic clusters, entity relationships, pillar structure |
| 4 | AEO | Direct answers, FAQ quality, snippet and AI Overview eligibility |
| 5 | GEO & AI visibility | Entity corroboration, citation-worthiness, AI platform measurement |
| 6 | Content & Editorial | Depth on the queries that already have impressions |
| 7 | Digital PR & Backlinks | **The critical path.** Referring domains for the position-85 problem |
| 8 | UX & CRO | 11 clicks must convert; contact path, proof, trust |
| 9 | Competitor & Keyword Intel | Who outranks us at 85 and why |
| 10 | Analytics & QA | Baselines, verification, regression catching |

---

## 3. Audit scope and what is already covered

| Area | Status | Where |
|---|---|---|
| Technical SEO | **Audited, clean** | `reports/website-aeo-geo-audit.md` §3 |
| Core Web Vitals | **Measured** — EN 99–100, AR 94–98 | same, §18 |
| Schema | **Audited** — 350 nodes, 0 invalid | `npm run seo` |
| Hreflang / i18n | **Audited** | `docs/strategy/BILINGUAL-WEBSITE-ARCHITECTURE.md` |
| Competitors | **Researched, 14 verified** | `research/competitor-analysis.csv` |
| Question database | **53 rows, 17 with measured data** | `research/ai-training-questions.csv` |
| AI visibility prompt set | **Written, never run** | `research/ai-visibility-test-set.csv` |
| Backlink profile | **Never audited — no tool access** | gap |
| Keyword volume / difficulty | **Never measured — no tool access** | gap |
| Copilot / AI citations | **Never read** — Bing AI Performance exists | gap |

---

## 4. The backlog

Priority: **C** critical · **H** high · **M** medium · **L** low.
Status: Pending · In progress · Done · **Verified**.

### Critical — the position-85 problem

| ID | Specialist | Cat | Issue | Implementation | Depends | Status | Verification |
|---|---|---|---|---|---|---|---|
| T-01 | On-Page | SEO | `pocab` split across two pages (8 impr @6.25, 6 impr @7.33), neither wins | Make `/insights/pocab-vs-gcse-f/` the canonical answer; `/method/` links to it with exact anchor text; no third page | — | **Done** | `pocab` position in GSC after 30 days |
| T-02 | Digital PR | SEO | Near-zero referring domains. Root cause of every position-85 query | Two routes only: the LinkedIn profile Website field, and the AUC instructor bio link. **Nile Air is out of scope — see §5a** | Ahmed | In progress (AUC requested, not yet live) | Referring domains in GSC → Links |
| T-03 | GEO | GEO | Entity uncorroborated off-site | Google Scholar, ORCID, Wikidata — in that order, Wikidata last (needs references first) | T-02 | Pending | `sameAs` count; name-query SERP |
| T-04 | Analytics | All | No backlink data | Ahrefs connected 7 Dec. Free plan: Site Explorer is locked ("Insufficient plan"), but the public Domain Rating endpoint works. **DR measured: 0** — see §4a | — | **Done, partially** | DR > 0 |
| T-05 | GEO | GEO | Copilot citations never read | Read 6 Dec 2026: **0 citations, 0 cited pages** over the 3-month window (8 Sep – 6 Dec). Flat zero, not a partial reading | Ahmed | **Done — baseline recorded** | Re-read monthly; first non-zero is the signal |

### High

| ID | Specialist | Cat | Issue | Implementation | Depends | Status | Verification |
|---|---|---|---|---|---|---|---|
| T-06 | Content | SEO | `generative ai for business ksa` — 7 impr @89.6, best non-brand query, thin coverage | Deepen the Saudi geo page on generative-AI-for-business specifically, not geography | — | Pending | Position < 40 |
| T-07 | Content | SEO | `ai for hr workshop riyadh` — 6 impr @97, no HR angle anywhere | HR/L&D section on the Saudi page; no new URL | — | Pending | Position < 50 |
| T-08 | On-Page | SEO | `/corporate-ai-training-saudi-arabia` 17 impr @76 vs Egypt 27 @40.5 | Diagnose the gap against the Egypt page; Saudi lacks local proof | T-06 | Pending | Position parity with Egypt |
| T-09 | Content | AEO | `ai consultant egypt` / `ai consultancy egypt` @84–89. Site sells training, not consulting | Decide: serve the intent honestly or ignore it. Do not fake a consulting offer | Ahmed | Pending | Decision recorded |
| T-10 | Digital PR | SEO | Absent from the listicles buyers shortlist from | Request inclusion — Edstellar and similar. Honest requests only | — | Pending | Listing live |
| T-11 | Content | SEO | Testimonials: four documented engagements, zero attributable quotes | Ask Kahraba, EECE, Logic Consulting, Orange | Ahmed | Pending | Quote published with name and title |
| T-12 | GEO | GEO | AI visibility baseline never run; 24-prompt set ready | Run it, record in `research/ai-visibility-test-set.csv` | Ahmed | Pending | Rows populated |
| T-13 | Content | SEO | Five unconfirmed facts on live case studies | Confirm; build already lists them | Ahmed | Pending | `check-seo-lengths` todo count → 0 |
| T-14 | UX/CRO | CRO | 11 clicks, conversion path unmeasured | GA4 reconnection or event check on contact/WhatsApp | T-15 | Pending | Conversion events firing |
| T-15 | Analytics | All | GA4 disconnected to free the Windsor free-tier slot | Upgrade Windsor, or alternate GSC/GA4 monthly | Ahmed | Pending | Both readable |

### Medium

| ID | Specialist | Cat | Issue | Implementation | Depends | Status | Verification |
|---|---|---|---|---|---|---|---|
| T-16 | Content | AEO | Case studies carry no `Article` node, unlike insights | Add `Article` to `CaseStudyDetail` | — | Pending | Rich Results Test |
| T-17 | Semantic | GEO | Four new engagements not in the topical map | Link them into related courses and geo pages | — | Pending | Internal links present |
| T-18 | On-Page | SEO | `/courses/ai-for-business-strategy` 4 impr @81 while siblings sit 3–8 | Diagnose: likely competing with the EECE case study | — | Pending | Position < 20 |
| T-19 | Content | SEO | `corporate training alexandria` @63 — a city with no page | Judge demand before building. Likely add Alexandria to the Egypt page, not a new URL | — | Pending | Decision recorded |
| T-20 | Content | SEO | `كورسات ai في مصر` @66 — Arabic commercial intent, under-served | Strengthen Arabic course-catalogue copy for this phrasing | — | Pending | Position < 30 |
| T-21 | AEO | AEO | Featured-snippet eligibility never assessed | Audit the 48 FAQ pages for direct-answer formatting | — | Pending | Snippet appearance |
| T-22 | Technical | SEO | Arabic pages 94–98 vs English 99–100; four font files | Decide whether to drop the Arabic 600 weight (~45 KB) — design call | Ahmed | Pending | Lighthouse ≥ 99 |
| T-23 | Content | GEO | Three logos missing from the clients wall | Orange (official SVG), PDC Group (official green icon — every wordmark on their site is white on transparent and invisible on a light cell), Azhar Dream (lifted from the events own branded frame). Wall now carries 14 | — | **Done** | 14 marks render, 7+7, none broken |
| T-24 | GEO | GEO | YouTube label questioned | Ahmed confirmed 6 Dec it was broadcast television. جروب الماميز appears nowhere on the site — it is only the channel hosting the clip. No change needed | — | **Verified** | Label matches source |
| T-25 | Competitor | SEO | Who actually occupies positions 1–10 on the eight commercial queries? | Manual SERP capture for each | — | Pending | Recorded per query |

### Low / experimental

| ID | Specialist | Cat | Issue | Implementation | Depends | Status | Verification |
|---|---|---|---|---|---|---|---|
| T-26 | Content | AEO | Tool comparison (ChatGPT/Claude/Gemini/Copilot) | High value, ages fast. Only with a visible review date | — | Pending | Published + dated |
| T-27 | Semantic | SEO | Momken for Her — public profile not yet researched | Public research only. No contact, per instruction | — | Pending | Findings recorded |
| T-28 | Content | SEO | Speaking history and podcast episode list still empty | Needs Ahmed's facts | Ahmed | Pending | Pages populated |
| T-29 | Analytics | All | Search volume unmeasured on 51 question rows | Semrush API units | Ahmed | Blocked | Rows populated |
| T-30 | Technical | SEO | IndexNow submissions never confirmed as accepted | Bing WMT → IndexNow panel | Ahmed | Pending | Submission log seen |

---

## 5a. Standing constraints

- **Nile Air is not to be approached, and no Nile Air email address is to be used, for any
  link-building, outreach or contact purpose.** Instruction from Ahmed, 6 Dec 2026. His Nile Air
  role stays on the site as a credential; it is not a channel. Any future backlink plan must route
  around it rather than re-propose it.
- The site contact address is the AUC one already in src/site.config.ts. No Nile Air address
  appears anywhere in the repository, and none should be added.


## 4a. Domain Rating — measured 7 December 2026

Source: Ahrefs public Domain Rating endpoint (free tier, no API units consumed). DR is a
0–100 log scale of backlink authority. It is the cleanest single explanation of the position-85
problem.

**ahmedamrousy.com: DR 0.0**

### Who outranks you, and by how much

| Competitor | DR |
|---|---|
| edstellar.com (directory/listicle) | **65** |
| leoron.com (GCC institute) | **51** |
| glomacs.com (GCC provider) | **38** |
| edudelphi.com (Egypt) | **30** |
| cls-learning.com | 0 |

A DR 0 site does not outrank a DR 51 site on a commercial query, however good the page is. This is
the whole of the diagnosis, now quantified rather than inferred.

### Link targets, ranked by what they would actually move

| Target | DR | Relationship | Status |
|---|---|---|---|
| **aucegypt.edu / business.aucegypt.edu** | **76** | Executive Education Instructor | Requested, not live. **Highest value available** |
| **asu.edu.eg** (Ain Shams) | **69** | DBA candidate | **Not yet pursued — second .edu, overlooked until now** |
| alxafrica.com | 67 | Runs Cairo HR/L&D events | Not pursued |
| **guc.edu.eg** | **57** | MBA alumnus | **Not yet pursued — alumni page** |
| nileair.com | 56 | Head of Marketing & PR | **Excluded by instruction — see §5a** |
| egyptinnovate.com | 40 | Egyptian ecosystem directory | Not pursued |
| momkenforher.com | 3.9 | Course instructor | Low value; research only, no contact |
| pdcgrp.com | 3.2 | Webinar organiser | Low value, but a natural ask |

### Owned profiles worth completing

These pass little or no direct equity — most are nofollow — but they corroborate the entity, and
answer engines read them.

| Platform | DR | Status |
|---|---|---|
| linkedin.com | 99 | Website field added 6 Dec |
| trustpilot.com | 94 | Not present |
| medium.com / substack.com | 94 | Not present — a syndication option for existing articles |
| researchgate.net | 93 | Present, in `sameAs` |
| crunchbase.com | 91 | Not present |
| wikidata.org | 90 | Not present. Needs references first |

**The finding that changes the plan:** two universities besides AUC — Ain Shams at DR 69 and GUC at
DR 57 — have a genuine, documented relationship with Ahmed and have never been approached. Both
routinely publish doctoral-candidate and alumni pages. That is two more `.edu`-class links that
were not on any previous list.

### What the free Ahrefs plan does not give

Referring-domain lists, backlink audits, organic keyword exports, competitor keyword gaps and
rank tracking all return `Insufficient plan`. Upgrading unlocks T-25 and a real link-gap analysis;
Domain Rating alone is enough to prioritise, not enough to audit.

## 5. Required access

| Need | Unlocks | Who |
|---|---|---|
| **Ahrefs** (`/mcp` authorise, or Windsor `ahrefs`) | T-04, T-25 — the backlink audit the critical path depends on | Ahmed |
| **Bing AI Performance** screenshot | T-05, T-30 — the only Copilot citation data that exists | Ahmed |
| **Semrush API units** | T-29 — real volume and difficulty | Ahmed |
| **Windsor paid tier** (free = 1 source) | T-15 — GSC and GA4 together | Ahmed |
| Logo assets, Al-Azhar decision | T-23 | Ahmed |

Nothing in the Critical block is blocked on tooling. T-02 and T-03 are emails and profile fields.

---

## 6. Roadmap

**Weeks 1–2 — authority, not code.** T-02, T-03, T-05, T-11. These address the position-85 problem
at its root. Nothing else in this plan matters as much.

**Weeks 3–4 — the eight commercial queries.** T-06 to T-09, T-18, T-20. Deepen the pages that
already have impressions rather than adding new ones.

**Month 2 — measurement and proof.** T-04, T-12, T-15, T-25. Then re-measure against §1.

**Month 3 — consolidate.** T-16, T-17, T-21, T-26. Re-run this audit in full and rewrite §1.

---

## 7. Changelog

| Date | Change |
|---|---|
| 2026-12-06 | Plan created. Baseline recorded. T-01 implemented and awaiting verification. |
| 2026-12-07 | Ahrefs connected. DR measured: ahmedamrousy.com 0 vs competitors 30-65. Link targets ranked in §4a; Ain Shams (DR 69) and GUC (DR 57) identified as unpursued .edu routes. |
| 2026-12-06 | T-05 Copilot baseline read: zero citations. T-23 logos complete (14 marks). T-24 resolved — TV label confirmed accurate. Ministry session topic confirmed and that case study filled out. |
