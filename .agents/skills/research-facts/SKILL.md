---
name: research-facts
description: "Research and verify historical or genealogical claims about the pre-2020 Sharhorod raion territory."
---

# Research sourced local-history facts

Find locally relevant facts without turning plausible stories, snippets, or weak citations into history. “Proved” means supported by inspectable evidence, not absolute certainty. The root contract governs scope, Ukrainian prose, trusted user readings, user-supplied facts, publication privacy, and archival reading. A confirmed transcription establishes the reading, not the truth of the document's assertions. Search-language requirements do not override source eligibility.

Apply the [research authorization rules](../../../AGENTS.md#research-authorization) before starting a new lookup or source inspection. When asked to edit, apply evidence, or queue a lead, reuse supplied or already-recorded material within that request.

## Start with existing evidence

Define the place, period, subject, and answer sought. When working from a task note, use its [scope and follow-up rules](references/task-lifecycle.md#scope-and-follow-ups) before choosing the next research step. Use the [source discovery steps](references/search-procedure.md) before external work. Read relevant checkpoints and exact passages rather than whole queues or books. Source records and summaries are retrieval aids, not evidence. Reuse inspected documents and accumulated coverage; do not repeat completed searches without a substantive gap or change.

A new investigation requires web searches and at least one inspected source document with an exact locator. Search in Ukrainian and the additional languages required by period and subject in the search procedure. Keep to any narrower source or method the user requested and report the resulting coverage. If the ordinary minimum cannot be met, record the limit. Continue while a concrete route could materially improve the answer; preserve worthwhile independent leads as atomic tasks. Optimize total research and integration effort, not elapsed time.

## Load details at the point of use

| Trigger | Required reference or skill |
| --- | --- |
| New investigation or substantive search gap | [Search procedure](references/search-procedure.md): local reuse, language routing, access bounds, human handoff, follow-ups |
| Select external routes | Read the trigger/priority section of [specialist databases](references/specialist-databases.md), then only applicable sections; for archival discovery/person indexes also read [search services](references/search-services.md) |
| Settlement, fond, explicitly requested surname, Nysh work, or archival scans | [Nysh and archival rules](references/nysh-archival.md); local checks precede `shepit.poshuk`; specialist operations require their named skills |
| Late-imperial towns, market towns, burgher communities, or volost relationships | [Historical administration](references/historical-administration.md), including the 1875 law lead |
| Resume, hand off, compact, delegate, defer retry, or change direction | [Continuity](references/continuity.md); delegate only when available and permitted |
| In `start-task`, findings raise a material source conflict, uncertain identity, or difficult placement across articles | [Independent evidence review pilot](references/continuity.md#independent-evidence-review-pilot) |
| Evaluate findings/inferences, draft the answer, or apply evidence | [Evidence and application](references/evidence-and-application.md), including negative-evidence limits and target discovery |
| Create, select, resume, update, or close a task | [Task lifecycle and completion](references/task-lifecycle.md); create new notes through [create-research-task](../create-research-task/SKILL.md) |
| Evaluate external sources or encounter potentially excluded article links | [evaluate-external-source](../evaluate-external-source/SKILL.md); mandatory replacement tasks override ordinary reader-value/follow-up gates, including reuse-only work |
| Find/maintain source records, copies, retained texts, or inspected passages | [manage-sources](../manage-sources/SKILL.md); queries, access logs, interpretation, and application stay in the task/evidence record |
| Choose article destinations | [content-placement](../content-placement/SKILL.md) |
| Create/revise cited passages, quotations, footnotes, or notes | [citations-and-notes](../citations-and-notes/SKILL.md) |

## Deliver evidence within scope

Record each claim, supporting evidence and exact locator, source type and limits, conflicts, and confidence. Distinguish reading confidence from historical-claim confidence and separate useful qualified inferences from explicit source assertions. Preserve source-supported local people, including obscure or single appearances, subject to the root contract's privacy assessment; assess ordinary detail for reader value. Record publication decisions in existing evidence sections. Keep operational failures outside article prose.

For a task, save supported findings as `found`, inspect actual candidate articles even when `targets` is empty, and record each valuable finding's destination or specific exclusion. Verify article application before `done`; an unresolved valuable destination keeps `found`. Add relevant existing wikilinks and bold the article title at its natural first mention. A standalone research request returns evidence and suggested Ukrainian wording unless article editing is requested. Following `start-task` authorizes application to relevant existing articles, not creation of new ones.
