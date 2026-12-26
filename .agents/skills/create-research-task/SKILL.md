---
name: create-research-task
description: "Create one focused, non-duplicate task in tasks/ from a vetted question, resource exploration objective or lead."
---

# Create a research-task note

Turn an already-vetted research question or follow-up lead into a task note in the repository-root `tasks/` directory. The calling workflow identifies a plausible change to an article under `content/` and decides whether the lead is worthwhile and supplies its basis; this skill handles task-note creation, not gap triage or substantive research.

## Workflow

1. **Resolve the task input.** Use the supplied research question, concrete clue or evidence, uncertainty, plausible leads, and target article paths. Do not invent missing facts, sources, article targets, or research already performed. Ask for clarification if the question or intended outcome is too ambiguous to write responsibly.
2. **Check the convention and queue.** Read `tasks/TEMPLATE.md`. Search `tasks/` by question, evidence, and intended outcome in every status. For ordinary tasks, report the matching note when it covers the same question and outcome. For mandatory article-link follow-ups, apply the [status and coverage rules](../research-facts/references/task-lifecycle.md#mandatory-article-link-follow-ups) before deciding whether a new note is needed.
3. **Choose one outcome.** Record the [research mode](../research-facts/references/task-lifecycle.md#research-mode-and-coverage) under «Питання». Keep one independently answerable question or one resource map or extraction scope per task. For exploration check duplicates by resource, mode and ranges. Link prior coverage and isolate the outstanding scope. Multiple articles may share one outcome.
4. **Resolve the priority before writing.** Use the user's explicit `article_value` when supplied. Otherwise apply the [defaults](#article-value-defaults).
5. **Create the note from the template.** Title it with the question or resource objective and use a unique descriptive `research-*.md` kebab-case filename. Preserve applicable template sections and instructions. Set `type: ResearchTask`, `status: queued`, today's date, the resolved `article_value`, and `targets` as a YAML sequence of all applicable repository-relative article paths. Use an empty sequence when an article outcome is plausible and the specific destination is still unknown.
6. **Record the lead honestly.** State why the question matters, identify the exact passage, evidence, or observation that prompted it, and preserve any uncertainty. List only plausible search terms, source types, collections, or local notes, clearly as leads rather than evidence. Do not claim that a source was inspected unless the supplied record says it was. Keep research-process logs empty except for applicable template guidance/placeholders; creating a task does not mean research has started.
7. **Set one completion condition.** Under `## Критерій завершення`, specify the answer or evidential limits for investigation. For exploration use the [coverage rules](../research-facts/references/source-exploration.md). Specify the inventory and tests or screening boundary to verify, including the remainder for a bounded batch. If the structure is unknown, require enumeration before screening. Leave actual probes to authorized execution. Omit the exploration log for investigations.
8. **Verify and report.** Run `npm run task:check-new -- tasks/research-<name>.md` on each new note and resolve any validation error before reporting success. Check the filename, other frontmatter, target paths, atomicity, duplicate scan, preserved uncertainty, and completion condition. Report each created task path and question, and any matching existing task instead of a new note. Do not edit target articles or other tasks as part of this skill.

## Article value defaults

Classify the main subject of the question and expected result. For article-link follow-up, classify the claim or subject the link serves.

- `high` for a loosely bounded local area such as Шаргородщина or Шаргородський ключ, or a named area such as Мурафський район or Шпиківський район whose boundaries in the period being researched substantially overlap the pre-2020 Sharhorod raion.
- `normal` for one or more explicitly named settlements or smaller places such as farms, factories, or buildings.
- `low` for one or more explicitly named people.

If no category clearly applies, ask the user which priority to use. Wait for their answer before writing that note and continue with any independent tasks whose priorities are clear.

## Boundaries

- Accept mandatory article-link follow-ups from [evaluate-external-source](../evaluate-external-source/SKILL.md). Preserve the stated decision, uncertainty, and whether the task seeks verification or an alternative. A question that resolves a required link use is in scope, including for a navigation link.
- Do not decide whether an editorial gap is worthwhile; follow the calling skill's relevance and value criteria.
- Do not research the question, verify source leads, create source records, or treat a catalog description or search result as inspected source evidence.
- Route existing tasks back to the caller with their status and next action. Task creation leaves existing notes unchanged.
- Keep standalone investigations without a plausible article change outside the task queue. Avoid creating tasks for wording improvements, blank sections or unbounded research.
