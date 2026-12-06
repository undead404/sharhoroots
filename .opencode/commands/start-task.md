---
description: Find and begin or resume an unfinished research task
agent: build
---

An explicit `start-task` request authorizes the research steps needed for the selected task in this chat. Continue within its question and completion criterion without seeking per-call confirmation, including after a retry or resumption. Queue independent questions for a separate pickup under the [research authorization rules](../../AGENTS.md#research-authorization).

Load and follow the `@research-facts` skill.

## 1. Select the task

Execute `node --import tsx scripts/find-task.ts $ARGUMENTS` (or `npm run task:find -- $ARGUMENTS`).

- It deterministically resolves the next actionable task (or the specific task when `$ARGUMENTS` is supplied), evaluates time gates (`not_before`), and outputs the task path, metadata, checkpoint, and next action.
- If the script reports no actionable tasks, an unexpired `not_before` delay, a metadata problem, or a blocker for an explicit argument, report the output and stop.
- Never mark a task `in_progress` before confirming that its next research step can begin.

The script is the sole authority for automatic selection order, eligibility, and tie-breaking. Use its selected task; do not independently rank or choose tasks from the directory.

## 2. Continue the selected task

Use the selected task’s question and completion criterion to apply the [scope and follow-up rules](../../.agents/skills/research-facts/references/task-lifecycle.md#scope-and-follow-ups). Follow the next-action guidance and checkpoint returned by the script, and read linked evidence before continuing. When the returned action is article follow-through, reuse the evidence already collected.

When maintaining task metadata:

- Set `retry_ready: true` only after confirming and recording that a technical cause was resolved or an essential dependency became available. Recheck before resuming; clear the flag on transition to `in_progress` or if the condition no longer holds. If an automatic candidate cannot proceed during selection, update its checkpoint and eligibility metadata, then rerun the script. Once research begins, stop at the selected task’s outcome.
- Reopen an exhausted search only with a documented materially different or newly available research route; an explicit task argument alone does not establish one.
- Preserve `article_value` on existing tasks unless the user explicitly requests a change. The selector treats an absent value as `normal`. For new tasks, follow [create-research-task](../../.agents/skills/create-research-task/SKILL.md).

## 3. Article follow-through and completion

- Treat `targets` as a working list, not a limit. Before article follow-through, search `content/` for relevant existing articles and expand `targets` with repository-relative paths that findings inform.
- Before setting `status: done`, account for every supported local-person mention and finding in destination articles. If valuable findings lack a suitable existing article, keep `status: found` and report the needed placement.
- In the final report, summarize the selected task, status transition, progress, articles updated, follow-up task links, and any remaining blockers.
