---
description: Find and begin or resume an unfinished research task
agent: build
---

An explicit `start-task` request authorizes work on one task within its question and completion criterion. That task is selected as soon as the selector returns it, even if work cannot begin. Keep it as the active task in this chat through retries and follow-ups. While it is unfinished, switch only when the user explicitly asks to start a different task. Honor an explicit research-only scope. Leave independent research questions for a separate pickup under the [research authorization rules](../../AGENTS.md#research-authorization).

Read [the coordination workflow](../../.agents/references/research-editorial-workflow.md) and [task lifecycle](../../.agents/skills/research-facts/references/task-lifecycle.md).

## Select the task

Run `node --import tsx scripts/find-task.ts $ARGUMENTS` (or `npm run task:find -- $ARGUMENTS`) once to select a task. Pass only the task path or title as the selector argument. A bare invocation in a chat with an unfinished selected task resumes that task by path. Treat a research-only instruction as a phase constraint. The script owns automatic eligibility, order, and tie-breaking. If it reports no actionable task, an unexpired time gate, or a metadata error, report the result and stop.

Read the selected task and its checkpoint before dispatch. If the next step requires a user contribution, record the dependency and the applicable status, ask for the specific missing input, and end the turn. When the user supplies it, resume that same task. For any other blocker, record the dependency and retry condition, then report them. A blocker or a completed task ends this invocation. Never run automatic selection again to pick a replacement.

## Dispatch the phase

- Apply the [mode and coverage check](../../.agents/skills/research-facts/references/task-lifecycle.md#research-mode-and-coverage) on pickup and before accepting a handoff, including an older `found` task with unfinished exploration. For authorized research, confirm work can begin, set `in_progress`, and give the researcher the objective, mode, permitted scope, criterion, checkpoint and any coverage log.
- For exploration, the parent applies the [task split](../../.agents/skills/research-facts/references/source-exploration.md#split-the-inventory-into-tasks) as soon as the inventory is known. Dispatch only the selected range. Verify its evidence and editorial outcome and report all queued ranges. End this invocation after the selected task.
- For article follow-through, invoke the historical editor with the existing evidence and candidate destinations. A verified `found` task starts here. Apply and verify the supported patch or record the editorial disposition. Ask before creating a new article unless its creation was expressly authorized.
- The parent manages status, `targets`, and the checkpoint. Preserve `article_value` on existing tasks unless the user requests a change. Apply the lifecycle's retry rules to the selected task.

Report the selected task, phase and status, findings, edited articles, follow-up links, and material blockers. For exploration include the coverage log, completed and remaining scope and next unit.
