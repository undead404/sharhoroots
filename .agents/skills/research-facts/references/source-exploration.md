# Source exploration

Choose by the requested outcome, even when the title is a question. “When did this school open?” is an investigation even with a named archive. “How can we search this archive?” calls for reconnaissance. “What can this archive tell us about the district?” calls for systematic extraction. Use reconnaissance as the opening step of extraction when needed. Keep the extraction criterion throughout.

## Define coverage before collecting findings

Record the resource, authorized boundaries, relevance rules, inspection depth and observable end condition. Respect source, access, language and method constraints in the [search procedure](search-procedure.md). Work within the requested corpus. Apply question-specific route prioritization to the order of work. A material gap in the answer is required for extra investigation routes, while exploration explicitly tests complementary paths within scope.

- **Reconnaissance** inventories the resource. Enumerate its sections, collections, periods, formats, indexing scope and access limits. Plan representative probes for each distinct section type and discovery mechanism, including how to reach later results and retrieve an item. Finish when the scoped inventory and planned tests account for each capability, observed behavior and limitation, with no essential test pending. Identify unexamined holdings for extraction. A sample supports only the tested behavior.
- **Systematic extraction** enumerates relevant material. Define what to screen, what qualifies for closer inspection and what to retain with locators. Partition by stable units such as series and file ranges, volumes and pages, or a documented list of settlements and name variants crossed with applicable datasets. Identify the inventory or query universe, ordering and end markers. Where totals are unknown, track the remaining branches and next links until exhausted. Limit completeness claims to the observable scope.

Map search (metadata and full text), browsing hierarchies, indexes, catalogues, filters, pagination, exports and permitted APIs where applicable. Record which holdings each reaches. Test alternative paths against each other, for example by browsing a series for records missed by its name index. Investigate discrepancies, split capped results into smaller ranges, and deduplicate by stable identifier. Document unavailable paths and why any redundant path adds no coverage. If only one route exists, record how that was established and its blind spots.

If full coverage is impractical, fix a reproducible batch before screening, such as series A, files 1–100 in catalogue order. Give the reason, parent scope, exclusions and remaining ranges. Respect any existing commitment to the full scope. Never shrink the assignment around successful searches. A session or worker slice can be smaller than the authorized task.

## Save and resume

Use the task's «Запис дослідження» as the durable coverage log. Reuse an existing matrix or compact contiguous ranges with identical outcomes. For standalone exploration without a task, maintain a resumable local Markdown log under `.agent-work/` and return its path and coverage summary. Use a stable resource identifier so later sessions can locate it. Respect public-record and privacy rules.

1. Save the plan and pending units before probing. After each unit or recoverable range, record date, unit ID, route, exact query or browse path, language, filters, sort, pages or stable IDs reached, outcome and evidence links. Record every search with zero hits or no relevant hits. Distinguish these from access errors and truncated results.
2. Mark units pending, partial, blocked or checked. Record justified exclusions separately. Add newly discovered in-scope branches. Distinguish screening from document inspection. A checked extraction unit requires screening to its end and processing all qualifying candidates to the agreed depth.
3. Before interruption or handoff, save the first unchecked locator, next route, remaining ranges and dependencies. Return the log path and coverage to the parent for «Поточний стан». Resume at that locator after reconciling prior work and any changed ordering or holdings. Reuse verified ranges and revisit only affected gaps.

## Verify the boundary

Reconcile the planned inventory against the log, including holes between ranges, alternative paths, negative searches and new branches. For example, with files 1–40 and 61–100 checked, resume at 41 even if the report already contains publishable discoveries. Findings, document counts, article edits and report quality never determine coverage.

Continue through all actionable units in the assignment. For a completed bounded task, state precisely what was covered and preserve the remainder with the next starting point in the log. Link a matching or newly queued continuation for outstanding article-relevant work under the [follow-up rules](task-lifecycle.md#scope-and-follow-ups). Leave its execution for a separate pickup. Report coverage and remaining scope even when the batch yielded nothing.
