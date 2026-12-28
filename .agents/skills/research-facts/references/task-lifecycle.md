# Research task lifecycle and completion

Read when creating, selecting, resuming, updating, or closing a research task. These conventions also define the evidence record for standalone research.

## Scope and follow-ups

- Use `## Питання` and `## Критерій завершення` to bound the assignment. A task must have a plausible article outcome when queued. A specific destination can emerge later. Record relevant sidenotes, including discoveries that eventually stay outside the article, in the existing task.
- For an independent question with a concrete clue and a plausible article change, use [create-research-task](../../create-research-task/SKILL.md). Include the exact locator, uncertainty and potential target. Link the new or matching task in `## Поточний стан`. Its investigation needs its own pickup.
- Keep `targets` as a YAML sequence of affected article paths. Treat it as provisional routing, and update it after checking existing pages. Use an empty sequence if the target is still unknown. Standalone work without an article outcome goes in the answer and applicable source records.

## Research mode and coverage

Read the objective and completion criterion even for older notes headed «Критерій завершення». Infer missing mode from the intended outcome. Use investigation for a specific answer, reconnaissance for a resource map and systematic extraction for discovery across a corpus. For either source mode, apply [source exploration](source-exploration.md). Record the mode and measurable boundary before dispatch. Reconcile existing logs first. Treat undocumented coverage as outstanding. Preserve explicit limits and resolve consequential scope ambiguity with the user.

Before editorial handoff, `found`, `done` or `no_result`, verify the assigned inventory against the saved log. A vague request for useful findings or a report still requires coverage. Verify that the [task split](source-exploration.md#split-the-inventory-into-tasks) accounts for the full original scope. Keep actionable gaps inside the selected range `in_progress` and apply dependency or failure statuses for essential unresolved obstacles. Linked ranges have independent statuses. Then apply the ordinary evidence and editorial checks.

## Status and resumption

The parent owns transitions. Keep the [task template](../../../../tasks/TEMPLATE.md) checkpoint up to date.

| Status | When the parent sets it |
| --- | --- |
| `queued` | The task is ready and work has yet to begin. |
| `in_progress` | Authorized work is underway and can proceed. |
| `deferred` | An essential dependency has a concrete retry time. Set `not_before` with an absolute time and offset. |
| `blocked` | An essential dependency is unavailable without a concrete retry time. Name what would unblock the work. |
| `found` | Supported findings are saved and in-scope editorial disposition is pending, including a required page awaiting authorization. |
| `done` | The assignment criterion is verified. Required article work is applied, already covered, or given a specific editorial disposition. When the criterion calls only for research, a durable supported evidence record can suffice. |
| `no_result` | A bounded investigation yielded no useful supported result and no essential check is pending. Record scope and exhausted routes. |
| `fail` | A technical failure stopped the run. Record the failure and what would allow a retry. |

Check due deferrals before starting. When the dependency becomes available, change to `in_progress` and clear the time gate. For `fail` or `blocked`, set `retry_ready: true` only after confirming and recording that the cause was resolved or the essential dependency is available. Recheck on resumption and clear the flag when starting or if the condition has changed. Reopen `no_result` only for a materially different or newly available research route. A supported negative finding or a documented archival gap can be a result. An exhausted search establishes the limits of that search.

## Mandatory article-link follow-ups

Apply this section when [create-research-task](../../create-research-task/SKILL.md) finds an existing note for a link that requires scheduling. Compare its question, recorded outcome, and evidence with the current article passage and link function. The same URL can serve different uses. One answer may cover several occurrences without requiring several investigations.

| Existing status | Action |
| --- | --- |
| `queued`, `in_progress`, `deferred`, `blocked`, or `fail` | Reuse a task that covers the unresolved work. Report its status and any dependency or retry condition. Respect the existing time and retry gates. |
| `found` | Reuse the recorded findings for article follow-through if they cover the use. If application is outside the current scope, report the existing task and pending application. |
| `done` | Verify the recorded disposition against the current article. If a usable resolution was never applied or the citation was reintroduced, apply or restore the recorded resolution when authorized. If application has to wait and task maintenance is authorized, restore `found` when verified findings await application and record the reason. If the note lacks a usable resolution for the same question, report the incorrect closure for correction under the ordinary lifecycle. |
| `no_result` | Reuse the recorded attempts and limits. With a materially different or newly available route, hand off resumption of the existing task under the normal authorization rules. Otherwise report the unresolved disposition and consider an evidence-based editorial resolution within scope. |

Queue a new note for a distinct question that existing work leaves uncovered. Keep applicable existing findings and attempts linked. If the current scope prevents the needed task maintenance or article application, report the existing path and the specific pending action. An exhausted search or a completed task with unapplied findings does not resolve the link.

For follow-through, record and verify the disposition in the current article. This can be an eligibility or exception decision that justifies retaining the link, an admissible replacement for the claim or link function, or a supported editorial qualification or removal. A link-only resolution can be a finding for `found` and `done` under the same lifecycle.

## Completion check

- Verify the checkpoint records the question, the actual evidence and exact locators, established readings, material limits and conflicts, and the unresolved next action. For new research, verify coverage and source inspection under the [search procedure](search-procedure.md), including any authorized narrower method. For application-only work, use recorded coverage.
- When article follow-through is in scope, verify the editor checked the relevant tasks, source records and article destinations even if `targets` was empty. Check the [editorial decisions](../../../../EDITORIAL.md#відбір-історичних-відомостей) in the task, including material exclusions and any remaining action. Pending placement or new-page approval keeps `found`. An essential in-scope research gap returns to the research phase under the status rules above.
- Before setting `done`, verify the completion criterion and applicable [coordination checks](../../../references/research-editorial-workflow.md#validate-and-integrate). A supported result with a complete, justified no-change review can be `done` even if every candidate was excluded. For a patch, verify the actual diff against the evidence, relevant wikilinks and the article title at its natural first mention. Preserve exact source citations, meaningful uncertainty and negative evidence within source bounds.
- Before setting `no_result`, verify the bounded search, its material limits, and the absence of an essential pending check. Use `blocked`, `deferred`, or `fail` when their conditions apply.
