# Research and editorial workflow

Read when coordinating substantive historical research, article creation or revision, or when resuming an assignment at an evidence or editorial handoff.

## Coordinate

1. Define the authorized question, completion criterion, and whether the assignment includes article work. For `start-task`, use the shared command and the [task lifecycle](../skills/research-facts/references/task-lifecycle.md). An explicit research-only request or criterion stops after the evidence outcome. Planning does not authorize research. A direct research request authorizes investigation within its scope. Editorial-only work uses existing evidence.
2. Delegate substantive investigation to the historical researcher. Delegate article creation, narrative additions and substantive editorial revisions to the historical editor. Changes to historical meaning, attribution, scope, identity or certainty count even when confined to one line. Pure wording, punctuation, routine metadata and citation formatting that preserve meaning can stay with the parent. A dedicated edit-meaning request calls for the editor.
3. Use actual configured roles as described in [agent setup](agent-setup.md#historical-roles). Keep the assignment scoped and start it without the parent transcript when supported. Ask for a separate composition role or validator only when a demonstrated gap warrants the extra pass. Give paths, constraints, and the completion criterion. In a runtime that cannot invoke an appropriate role, preserve progress and report which phase is pending. The parent may coordinate and run mechanical checks.
4. Pursue quality, then total cost, then elapsed time. Reuse evidence and keep the researcher and editor sequential where findings need to exist before selection. Integrated cost includes handoff, duplicated work, and validation.

## Research handoff

Pass the research mode and completion criterion with the assignment. For resource mapping or systematic extraction, apply the [coverage check](../skills/research-facts/references/task-lifecycle.md#research-mode-and-coverage) before accepting the outcome or moving to editorial work. Have the researcher update the exploration log and the parent summarize it in the checkpoint. For standalone exploration return the saved log path and remaining scope.

Give the researcher the question, permitted tools and sources or ranges, current checkpoint and known evidence paths. Assign one writer per note. The researcher reads the [research skill](../skills/research-facts/SKILL.md), records source material separately from interpretation, and saves material sidenotes in the same task. Findings stay available after an editorial exclusion. Source records describe actual sources used and their inspected passages. For a standalone investigation without a task, update reusable source records and return the cross-source answer to the requester. `tasks/` and `sources/` are public on GitHub. Keep sensitive or restricted detail in appropriate local storage and record only safe references in tracked files.

The parent verifies the research outcome and owns `status`, `targets`, and queue follow-ups. Use `found` when saved findings still await in-scope editorial disposition. A later run can resume that phase using the collected evidence. Complete research-only work against its own criterion. A gap supported by inspected records can be a finding. A bounded search with no useful supported result and no essential check pending uses `no_result`.

## Editorial handoff

Give the editor the scope and constraints, existing article or candidate paths, entry points to the notes, supplied evidence if any, and an ignored draft path. The editor follows [edit-historical-prose](../skills/edit-historical-prose/SKILL.md) and independently searches original records in `tasks/` and `sources/`. Identified notes, aliases and previous findings are starting points. An ingestion or other narrowly scoped command still limits what can be added to the article and which operations are authorized.

On both first review and resumption, apply the current [editorial selection policy](../../EDITORIAL.md#відбір-історичних-відомостей) to pending findings. An older task asking for article additions requires editorial review even when the outcome is no change. Check that the editor accounted for material findings and that the evidence supports the decisions, including any exclusions or requests for further investigation. If no patch is warranted, skip the prose and patch checks and record the disposition before the completion check.

When the editor identifies a material evidence gap, ask for the affected claim, what the current record supports and what would resolve it. Send in-scope research back to the researcher. Keep an out-of-scope lead in the existing task when there is one. Queue a grounded follow-up only when it could improve an article. Proceed with independently supported passages. An outstanding need for a new page leaves the finding `found`. Obtain authorization before creating the page and check its directory's schema.

## Validate and integrate

Before opening the editor's review record, read the revised paragraphs in article order and with their surrounding text. Check that the reader can follow what happened and understand any qualification without piecing together the source paperwork. If a paragraph reads like a research log, return that passage to the editor with the reader's question it should answer.

Review the editor's note coverage, exact claim-to-passage references and decisions about material findings. For each changed historical claim, check the cited support, identity, attribution and uncertainty. Check placement, policy and privacy, meaningful positive and negative claims, and preservation of useful material, footnotes and links. Reopen corpus discovery when a concrete gap warrants it.

Check the patch scope against the working tree, including existing user edits. Send substantive corrections back to the editor. Apply only the validated patch and run the [repository checks](verification.md). Record material decisions, evidence and unresolved gaps in the existing task. Keep the detailed editorial review checklist with the draft through validation. Use the [completion check](../skills/research-facts/references/task-lifecycle.md#completion-check) before changing task status.
