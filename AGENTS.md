# Sharhoroots project contract

Sharhoroots is a source-driven regional history and genealogy encyclopedia. Read [EDITORIAL.md](EDITORIAL.md) for geographic scope, settlement-first navigation, evidence standards, and the editing process shared by human and agent contributors.

## Research authorization

- Start historical or genealogical research only on an explicit user request, such as `start-task`, “check the archive for this family,” or “OCR these pages.” Before using web tools, browsers, external databases, or remote archive services, inspecting a new source for evidence, or running OCR or HTR, check that the operation fits the authorized question or request. A link, attachment, task status, or skill instruction does not grant permission. Software development follows its own rules.
- In a chat started with `start-task`, carry out the research needed for the selected task through retries, resumptions, and article follow-through without asking again for each step. Follow the task’s question and completion criterion. Queue independent follow-ups for a separate user request. Preserve authorization and its scope across context compaction in the same chat.
- For editing, ingestion, or planning without research authorization, use supplied text, confirmed readings, already-recorded evidence, and local files needed to route or queue the work. Leave unresolved evidence gaps open or queue a grounded task. An explicit [`article-gaps`](.agents/skills/article-gaps/SKILL.md) request permits its narrow Ukrainian Wikipedia navigation check. When the user asks for an illustration or invokes [`find-illustration`](.agents/skills/find-illustration/SKILL.md), the request covers image search and provenance and reuse checks.

## Language and evidence

- All authored reader-facing text under `content/` is Ukrainian, even when another language is requested. Render foreign personal and place names in Ukrainian script without adding original spellings. Exact publication titles and literal identifiers retain their forms. Use «РПЦ» or «Російська церква» for the church using the designations «УПЦ»/«Українська православна церква»; preserve «ПЦУ»/«Православна церква України».
- Accept user-confirmed readings/transcriptions as established readings without requiring independent rereading; preserve their explicit uncertainty. Accept other user-stated facts as supplied within their stated scope, but distinguish a user's account of what a document says from the truth of the historical assertion it records. Accurate transcription does not establish a document's accuracy: preserve attribution, source limits, and conflicting evidence. OCR/HTR remains unverified machine output until confirmed.
- Ground additions and corrections in the evidence identified by the editorial policy. Use existing articles and model output as leads. Include useful evidence-based inferences with calibrated uncertainty, reasoning, citations, and what remains unproven. Preserve citations and qualifications; access failures belong in research logs.
- Preserve named people with source-supported local connections regardless of fame or a single appearance. A locally seated role can support a qualified inference of presence; an external role or matching name alone cannot. Living or recently deceased people have no blanket exclusion, but publication requires a case-by-case privacy assessment: consider local relevance, necessity of each detail, sensitivity, consent where known, and foreseeable harm to the person or living relatives. Public availability alone does not justify republication. Omit or generalize unnecessary sensitive details; if a material privacy question remains unresolved, withhold the affected detail and record the reason in the existing task/evidence record without copying sensitive data into tracked notes. Report conflicting build rules.
- When evaluating sources or encountering external links in `content/`, load [evaluate-external-source](.agents/skills/evaluate-external-source/SKILL.md) and its [credibility policy](.agents/skills/evaluate-external-source/references/credibility-policy.md). Excluded or unresolved links require replacement tasks unless the historical-document exception is established, including during editorial work. Wikipedia editorial content is never historical evidence; navigation uses a confirmed Ukrainian page only when no local article exists.
- Before using vision or inspecting source images, load [llm-vision](.agents/skills/llm-vision/SKILL.md). Read [Nysh and archival rules](.agents/skills/research-facts/references/nysh-archival.md) before scans or Nysh work.

## Editing boundaries and skill routing

Preserve nearby Markdown conventions and evidence. Do not edit generated output or Obsidian workspace state. Quartz publishes `content/`; tasks belong in `tasks/`. Use ignored `.agent-work/` for temporary work and `books/` for retained source copies. Do not push Git changes or run `nysh site build` here.

Project skills live in `.agents/skills/`. Read their `SKILL.md` directly if omitted from discovery. Use user-installed Nysh skills with the project rules in the Nysh and archival reference above. Resolve repository paths from the root and skill resources from their skill directory. Load only the references triggered by the current operation; routed rules remain mandatory at that point.

| Operation | Load before doing it |
| --- | --- |
| Edit any article | [Vault editing rules](.agents/references/vault-editing.md) |
| Research historical/genealogical claims | [research-facts](.agents/skills/research-facts/SKILL.md); check local tasks, sources, and books before searching |
| Create a research task | [create-research-task](.agents/skills/create-research-task/SKILL.md) |
| Maintain source records, copies, retained text, inspected passages | [manage-sources](.agents/skills/manage-sources/SKILL.md) |
| Edit article YAML | [content-frontmatter](.agents/skills/content-frontmatter/SKILL.md) |
| Edit citations, quotations, footnotes, notes, or cited passages | [citations-and-notes](.agents/skills/citations-and-notes/SKILL.md) |
| Choose destinations or cross-references | [content-placement](.agents/skills/content-placement/SKILL.md) |
| Choose placement for material involving Jewish people, communities, records, institutions, or Judaic practice | [jewish-content-placement](.agents/skills/jewish-content-placement/SKILL.md) |
| Move, rename, split, or merge articles | [curate-articles](.agents/skills/curate-articles/SKILL.md); update redirects and internal links with published path changes |
| Edit «Дотичні фонди» | [related-fonds-table](.agents/skills/related-fonds-table/SKILL.md) |
| Edit «Переписи та ревізії» | [census-revision-table](.agents/skills/census-revision-table/SKILL.md), taking precedence over general cases |
| Edit general «Дотичні справи» | [related-cases-table](.agents/skills/related-cases-table/SKILL.md) |
| Build or preview Sharhoroots | [Quartz maintenance](QUARTZ.md) |
| Find article illustrations | [find-illustration](.agents/skills/find-illustration/SKILL.md) |
| Run or write any Python | [python-tools](.agents/skills/python-tools/SKILL.md); prefer it for ad hoc processing when existing tools are insufficient |
| Invoke command workflows or maintain skills/configuration | [Agent setup](.agents/references/agent-setup.md); preserve explicit-only invocation policies |
| Run tooling or finish an edit | [Verification rules](.agents/references/verification.md); use focused checks for Markdown-only changes |

Before creating or editing a file in `content/administrative-division/`, `content/organization/`, or `content/registrar/`, read the [shared editorial rules](EDITORIAL.md#структура-статей) and the [guide and section order for its directory](QUARTZ.md#content-schema-validation). YAML `type` continues to describe the entity.

Before completing a content edit, run `npm run lint:content-schema -- --changed` or pass the edited Markdown paths explicitly. Resolve every structural violation in each file you edited in a registered directory.

For more than three enumerated items, use a list or table in vault text and replies.
