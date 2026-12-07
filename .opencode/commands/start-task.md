---
description: Find and begin or resume an unfinished research task
agent: build
---

An explicit `start-task` request authorizes steps within the selected task's question and completion criterion in this chat. Honor an explicit research-only scope. Leave independent research questions for a separate pickup under the [research authorization rules](../../AGENTS.md#research-authorization).

Read [the coordination workflow](../../.agents/references/research-editorial-workflow.md) and [task lifecycle](../../.agents/skills/research-facts/references/task-lifecycle.md).

## Select the task

Run `node --import tsx scripts/find-task.ts $ARGUMENTS` (or `npm run task:find -- $ARGUMENTS`). Pass only the task path or title as the selector argument. Treat a research-only instruction as a phase constraint. Use the selected task and checkpoint. The script owns automatic eligibility, order, and tie-breaking. If the script reports no actionable task, an unexpired time gate, or a metadata error or blocker for an explicitly requested task, report the result and stop.

## Dispatch the phase

- For a research action, confirm work can begin, set `in_progress`, and invoke the historical researcher with the question, permitted scope, and checkpoint. Review the recorded outcome before moving the task to `found`, closing it, or recording a blocker.
- For article follow-through, invoke the historical editor with the existing evidence and candidate destinations. A `found` task starts here. Apply and verify the supported patch or record the editorial disposition. Ask before creating a new article unless its creation was expressly authorized.
- The parent manages status, `targets`, and the checkpoint. Preserve `article_value` on existing tasks unless the user requests a change. Preserve retry rules from the lifecycle. For automatic selection, rerun the selector after recording an unavailable candidate when research on that task could not begin. Once it has begun, stop at that task's outcome.

Report the selected task, phase and status, findings, edited articles, follow-up links, and material blockers.
