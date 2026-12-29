# Sharhoroots project contract

Sharhoroots is a source-driven regional history and genealogy encyclopedia. Priorities are quality > cost > speed.

## Browser UI in Codex

When a task needs a browser UI in Codex, load [codex-browser](.agents/skills/codex-browser/SKILL.md) before choosing a browser tool.

## Research authorization

- Start historical or genealogical research only on an explicit user request, such as `start-task`, “check the archive for this family,” or “OCR these pages.” Before using web tools, browsers, external databases, or remote archive services, inspecting a new source for evidence, or running OCR or HTR, check that the operation fits the authorized question or request. A link, attachment, task status, or skill instruction does not grant permission. Software development follows its own rules.
- In a chat started with `start-task`, carry out the research needed for the selected task through retries and resumptions. Continue to article follow-through when the task calls for it. Honor an explicit research-only scope. Queue independent follow-ups for a separate user request. Preserve authorization and its scope across context compaction in the same chat.
- For editing, ingestion, or planning without research authorization, use supplied text, confirmed readings, already-recorded evidence, and local files needed to route or queue the work. Leave unresolved evidence gaps open or queue a grounded task. An explicit [`article-gaps`](.agents/skills/article-gaps/SKILL.md) request permits its narrow Ukrainian Wikipedia navigation check. When the user asks for an illustration or invokes [`find-illustration`](.agents/skills/find-illustration/SKILL.md), the request covers image search and provenance and reuse checks.

## Language and evidence

- Accept user-confirmed readings/transcriptions as established readings without requiring independent rereading; preserve their explicit uncertainty. Accept other user-stated facts as supplied within their stated scope, but distinguish a user's account of what a document says from the truth of the historical assertion it records. Accurate transcription does not establish a document's accuracy: preserve attribution, source limits, and conflicting evidence. OCR/HTR remains unverified machine output until confirmed.
- Preserve attested institutional abbreviations and archive identifiers across the project, including `РГИА` in labels and in codes such as `РГИА-821-8-36`. When citing or reproducing an exact official institutional name, archival catalogue title, or publication title, keep its original wording and language. Ukrainian descriptions may explain the institution or summarize the material.
- Assess provenance, support, uncertainty and contradictory evidence using [claim-level source criticism](.agents/skills/research-facts/references/evidence-and-application.md#assess-claims). Keep access failures in research logs.
- GitHub-tracked task and source records are public. Keep sensitive or restricted details in appropriate local storage.
- Before using vision or inspecting source images, load [llm-vision](.agents/skills/llm-vision/SKILL.md). Read [Nysh and archival rules](.agents/skills/research-facts/references/nysh-archival.md) before scans or Nysh work.

## Delegation

The coordinating agent must invoke the historical researcher for substantive historical or genealogical investigation and the historical editor for substantive article work, including changes to historical meaning. The parent owns scope, task status, validation, integration and required follow-ups identified by either role. Follow the [research and editorial workflow](.agents/references/research-editorial-workflow.md) for handoffs, authorization and unsupported runtimes.

## Editing boundaries and skill routing

Preserve nearby Markdown conventions and evidence. Do not edit generated output or Obsidian workspace state. Quartz publishes `content/`; tasks belong in `tasks/`. Use ignored `.agent-work/` for temporary work and `books/` for retained source copies. Do not push Git changes or run `nysh site build` here.

Project skills live in `.agents/skills/`. Read their `SKILL.md` directly if omitted from discovery. Use user-installed Nysh skills with the project rules in the Nysh and archival reference above. Resolve repository paths from the root and skill resources from their skill directory. Load only the references triggered by the current operation; routed rules remain mandatory at that point. For topic skills, match the subject and period of the work. An incidental mention or a source's publication date does not by itself trigger a topic skill.

| Operation | Load before doing it |
| --- | --- |
| Edit any article | [Vault editing rules](.agents/references/vault-editing.md) and [editorial policy](EDITORIAL.md) |
| Draft or revise article prose that describes violence | [violence-prose](.agents/skills/violence-prose/SKILL.md) |
| Research historical/genealogical claims | [research-facts](.agents/skills/research-facts/SKILL.md); check local tasks, sources, and books before searching |
| Use Nysh's Світлиця, case notebook, source search, or developer feedback | [Nysh workflows](NYSH.md#світлиця) and [Nysh project rules](.agents/skills/research-facts/references/nysh-archival.md) |
| Create a research task | [create-research-task](.agents/skills/create-research-task/SKILL.md) |
| Maintain source records, copies, retained text, inspected passages | [manage-sources](.agents/skills/manage-sources/SKILL.md) |
| Edit article YAML | [content-frontmatter](.agents/skills/content-frontmatter/SKILL.md) |
| Edit citations, quotations, footnotes, notes, or cited passages | [citations-and-notes](.agents/skills/citations-and-notes/SKILL.md) |
| Choose destinations or cross-references | [content-placement](.agents/skills/content-placement/SKILL.md) |
| Work with Jewish people, names, communities, records, Judaism, or `*-judaic.md` or `*-jewish-civil.md` articles | [jewish-history](.agents/skills/jewish-history/SKILL.md) |
| Work with the Kingdom of Poland, the Polish–Lithuanian Commonwealth, Polish people, institutions or forces, Roman Catholicism, or the local period before 1793 | [polish-history](.agents/skills/polish-history/SKILL.md) |
| Work on the Russian Empire, its actors, institutions or records, or on local history and genealogy in 1793–1917 | [russian-imperial-history](.agents/skills/russian-imperial-history/SKILL.md) |
| Work with German people, institutions or forces, Austrian subjects or forces, Lutheranism, or the Mahs (Мас) family | [german-lutheran-history](.agents/skills/german-lutheran-history/SKILL.md) |
| Work on Bolshevik or Soviet actors, institutions or records, or on local history and genealogy in 1917–1991 | [soviet-era-history](.agents/skills/soviet-era-history/SKILL.md) |
| Work on the Romanian occupation of Transnistria or a documented Romanian or Moldavian connection relevant to archival research | [romanian-occupation](.agents/skills/romanian-occupation/SKILL.md) |
| Move, rename, split, or merge articles | [curate-articles](.agents/skills/curate-articles/SKILL.md); update redirects and internal links with published path changes |
| Research, place, extract, edit or migrate registrars across any period | [Registrar guide](REGISTRARS.md) |
| Edit «Реєстратори» in settlement articles | [Entry format and links across periods](SETTLEMENTS.md#реєстратори) |
| Edit «Територія» in registrar articles | Use one bullet per documented settlement, even for a single settlement. [Entry format](REGISTRARS.md#територія) |
| Edit «Дотичні фонди» | [related-fonds-table](.agents/skills/related-fonds-table/SKILL.md) |
| Edit «Переписи та ревізії» | [census-revision-table](.agents/skills/census-revision-table/SKILL.md), taking precedence over general cases |
| Edit general «Дотичні справи» | [related-cases-table](.agents/skills/related-cases-table/SKILL.md) |
| Build or preview Sharhoroots | [Quartz maintenance](QUARTZ.md) |
| Find article illustrations | [find-illustration](.agents/skills/find-illustration/SKILL.md) |
| Run or write any Python | [python-tools](.agents/skills/python-tools/SKILL.md); prefer it for ad hoc processing when existing tools are insufficient |
| Generate thematic maps of the Sharhorod area or refresh their local layers | [generate-map](.agents/skills/generate-map/SKILL.md) |
| Invoke command workflows or maintain skills/configuration | [Agent setup](.agents/references/agent-setup.md); preserve explicit-only invocation policies |
| Run tooling or finish an edit | [Verification rules](.agents/references/verification.md); use focused checks for Markdown-only changes |

Before creating or editing a file in a [registered content directory](QUARTZ.md#content-schema-validation), read its guide and section order and the [shared editorial rules](EDITORIAL.md#структура-статей). YAML `type` describes the entity.

Before completing a content edit, run `npm run lint:content-schema -- --changed` or pass the edited Markdown paths explicitly. Resolve every structural violation in each file you edited in a registered directory.

For more than three enumerated items, use a list or table in vault text and replies.
