# Vault editing rules

Read before editing articles under `content/`. These are detailed applications of the root contract; load the named specialist skills only for the operations being performed.

- Preserve existing Markdown structure, YAML frontmatter, Obsidian wikilinks, embeds, and naming conventions. Prefer conventions of nearby notes over introducing a new format.
- Whenever creating or maintaining reusable external-source records, local-copy references, retained source texts, or passage inspection metadata in `sources/`, load and follow `.agents/skills/manage-sources/SKILL.md`. It owns the source-record schema and artifact provenance; `research-facts` owns historical research and interpretation. Normalize edited records incrementally and validate them with `npm run lint:sources -- --strict <record-paths>`; do not infer inspection or alter confirmed readings during migration.
- Whenever creating or editing YAML frontmatter under `content/`, load and follow the `content-frontmatter` skill. Treat its field definitions as the metadata standard; keep optional fields optional, do not guess missing values, and do not make unrelated metadata sweeps.
- Whenever creating or editing tables, load the matching skill: `related-fonds-table` for `Дотичні фонди`, `census-revision-table` for `Переписи та ревізії`, and `related-cases-table` for general `Дотичні справи` (the specialized census/revision rule takes precedence for `Переписи та ревізії`).
- **Language rule for `content/`:** Write all authored, reader-facing text in Ukrainian, including article prose, vault note titles, frontmatter descriptions, headings, captions, table text, labels, and citation explanations. Do not switch languages even when asked to draft in another language. The sole exception is the exact title of an actual publication (book, article, website), which may remain in its published language; add a Ukrainian explanation when useful. Translate or summarize quotations, archival descriptions, and other source wording in Ukrainian rather than reproducing them in another language.
- **Church naming:** Do not use «УПЦ» or «Українська православна церква» as an accepted name for the church using those designations; always refer to it as «РПЦ» or «Російська церква» in authored text and communication. «ПЦУ» and «Православна церква України» are valid names and must not be replaced. Preserve literal URLs, identifiers, and exact publication titles when required for source identification.
- Render foreign personal and place names in Ukrainian script in `content/`: use an established Ukrainian form when one exists; otherwise transliterate/transcribe consistently without inventing an identity or silently changing a historically significant form. Do not add the original foreign spelling alongside the Ukrainian form. Foreign names may remain as part of an exact publication title under the exception above. Preserve source spellings in research records outside `content/` when needed for verification.
- Do not translate or alter literal identifiers, archival references, URLs, or machine-required syntax; these are data, not reader-facing prose. Where metadata contains free-text descriptions or labels, write them in Ukrainian.
- Before finishing any edit under `content/`, check newly written or revised reader-facing text for non-Ukrainian wording and foreign names left in non-Ukrainian script. Keep exact publication titles and literal identifiers unchanged; translate or adapt everything else.
- Apply the [root evidence rules](../../AGENTS.md#language-and-evidence) to supplied facts, document assertions, confirmed readings, and machine text. In an edited passage, preserve the attribution and scope of each claim. Keep conflicting accounts distinct.
- Do not invent historical or genealogical facts, identities, dates, or source details. For claims derived from outside sources or inference, distinguish what a source states from interpretation, evidence-based hypotheses, and oral tradition. When direct proof is unavailable, include the strongest useful inference supported by inspected evidence in the relevant article, marked explicitly with calibrated language (_можливо_, _ймовірно_), explaining the evidence and reasoning, and stating what remains unproven. Cite the evidence; never make an inference sound like a source assertion. Uncertainty wording is not a substitute for evidence: if available material supports no reasonable inference, state that the question remains open rather than speculate.
- Treat named people in sources relevant to the target territory as valuable evidence, not trivia subject to a notability threshold. Preserve a person's name and source-supported local role, action, or appearance in the appropriate article even when obscure or appearing only once; do not omit them merely because a visit is not explicitly recorded. A documented appointment or role seated in a target settlement (e.g. a volost chief in Lozova) is a reasonable basis to infer that the person was probably present there at least once, unless evidence says otherwise (state this as an inference). An external role alone (e.g. a judge based in Mogilev) does not establish a local connection or visit; mention that person only when their specific action materially documents the target territory or its inhabitants. Do not infer identity from a name alone.
- Before publishing an edited detail about a living or recently deceased person, apply the [root privacy assessment](../../AGENTS.md#language-and-evidence). Record the reason for omitting, generalizing, or withholding details as directed there.
- Preserve citations and source links when editing claims. For claims from outside sources, recast unverified claims as evidence-based inferences when warranted, or flag what remains unknown; do not silently strengthen them.
- **Reader-facing attribution:** In `content/`, omit routine workflow credits such as «текст надано…», «читання користувача», or «читання Віталія Перегончука» when the citation already suffices. Do not mechanically replace «користувач» with a name or author link. Name the project author only when attribution clarifies an interpretation, original contribution, or reading authorship: use «В.П.» or «Віталій Перегончук» (inflected as grammar requires); link to `/author` only when useful, without repeating it routinely. Never call him «користувач» or expose the chat relationship in published text. Preserve source attribution and evidence qualifications.
- **Citations and notes:** Whenever creating or revising quotations, citations, footnotes, or notes in `content/`, load and follow `.agents/skills/citations-and-notes/SKILL.md`. Prefer Ukrainian paraphrases with precise Markdown source footnotes; use quotations only when wording matters.
- Apply the [Source credibility and replacement policy](../skills/evaluate-external-source/references/credibility-policy.md) whenever evaluating sources or encountering links in `content/`. For navigation-only Wikipedia links, use a confirmed Ukrainian-language page only when no relevant local article exists; never use Wikipedia editorial content as historical or genealogical evidence.
- Keep reader-facing evidence qualifications separate from research-process notes: article prose explains what evidence establishes; failed access attempts, tool errors, and agent limitations belong in the relevant `tasks/` research log. Add supported qualified inferences to the target article.
- Keep Ukrainian-script place-name forms, historical administrative units, and transliterations consistent with established Ukrainian usage and surrounding notes.
- Whenever creating a research task in `tasks/`, load and follow `create-research-task`. For finding/sourcing facts, load `research-facts`. For reorganizing, moving, or renaming articles, load `curate-articles`.
- For article illustrations, load `.agents/skills/find-illustration/SKILL.md`. A valid result is «Вибачте, відповідного зображення не знайдено» after a bounded search; never force a substitute. Evaluate photographs visually (exempt from the archival OCR/HTR vision ban). Photos dominated by churches/monasteries are reserved for those institutions' own articles; incidental appearance in a wider view is acceptable. Mills, schools, landmarks, and scenes are valid illustrations. Insert suitable images with an honest Ukrainian caption and precise citation immediately after the initial prose paragraph (or frontmatter).
- Use ignored `.agent-work/` as a disposable playground for exploratory scripts, downloads, and output.
- When an article's published path changes, update `content/_redirects` and internal links in the same change.
- For publication paths and generated output, see [Quartz maintenance](../../QUARTZ.md).
- When choosing where information belongs, cross-referencing, or assessing extraction/merging, load and follow `.agents/skills/content-placement/SKILL.md`.

## Settlement articles

Apply this structure to articles in `content/settlement/`. The folder index is a directory page.

Use only the following level-two headings, in this order. Keep both required sections even when evidence is pending. Use the sentence «Розділ у роботі.» as the entire body of an unfilled required section.

1. `Історія` (required)
2. `Адміністративна належність`
3. `Реєстратори` (required)
4. `Переписи та ревізії`
5. `Дотичні фонди`
6. `Дотичні справи`
7. `Див. також`
8. `Спільноти місцевих`

Arrange events chronologically under `Історія`. Give each level-three heading a year or range when supported, a century for older evidence dated at that scale, or a millennium for prehistoric evidence where the sources support that precision. Use the documented archaeological period if no narrower date is established. Place material without an established period under a level-three heading beginning «Датування не встановлено». Keep comparisons of sources next to the events they document and distinguish the date of an event from the date of a later account. Use level-four headings for details within a period as needed. Preserve old published fragment IDs and update affected wikilinks when changing heading text.

On pages with registrar information, put this callout after the short lead and before the first illustration or level-two heading.

```markdown
> [!info] Народження, шлюби та смерті
> [[#Реєстратори|Де шукати метричні книги й актові записи]]
```

Run `npm run lint:settlements` after changing settlement structure.
