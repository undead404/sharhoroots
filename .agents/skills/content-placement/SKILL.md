---
name: content-placement
description: "Choose article destinations, cross-references, and entity extraction for historical information."
---

# Place content by historical subject

Use this skill when choosing where historical or genealogical information belongs, deciding cross-references, or assessing an extraction or merge. Apply it within the calling workflow's evidence and editing permissions; it does not authorize research, new articles, or reorganization on its own. Paths in the examples below are relative to `content/`.

## Choose the primary home

Identify the historical subject, period, and scope of each event or source and inspect plausible existing pages. Use the ethnicity or religion of the people mentioned to guide placement when it materially shapes the documented subject. For records, assess the creator, its jurisdiction at the time, and the population actually covered. Distinguish the creator from the current custodian. A document may support different findings on different pages.

Check the dated finding against each candidate article’s [historical time limits](../../../EDITORIAL.md#часові-межі-статті) before placing it. Use the dates of the article’s actual subject, checking the frontmatter and cited history. Route material outside those limits to an existing article about its own historical subject when one fits.

Settlement pages (`content/settlement/`) cover the whole place and all its inhabitants across its documented history. Keep the following in the settlement account.

- Geography, place names, landownership, territorial development, and dated administrative affiliations.
- Settlement-wide demographic figures, including religious and ethnic breakdowns, family history, and local genealogical findings.
- General administrative, economic, industrial, and social history, including residents' activities when ethnicity or religion is incidental.
- Events affecting the settlement collectively, including the local effects of wars and reforms and significant developments in local institutions.

Place universal civil registration and general population records in the settlement or with the responsible civil institution, with access from the settlement page. Index district registry bureau records on the [corresponding raion page](../../../ADMINISTRATIVE-AREAS.md). In mixed cases route each council's part to its own registrar.

Institutional pages cover the following when supported.

- Founding, reorganization, dissolution, and succession.
- Jurisdiction and settlements or populations served, with documented periods of coverage.
- Leadership, personnel, and organizational structure.
- Activities and decisions.
- Fonds and records the body produced, with links to the affected settlements and other entities.

Before applying date limits or extracting an institution, compare existing registrar coverage under historical names and aliases. Apply the [registrar scope criteria](../../../REGISTRARS.md#межі-статті) before any expansion. Prefer dated cross-links when jurisdiction differs materially. Preserve provenance during transfer and leave unresolved boundaries explicit.

## Decide whether to extract

Check for an existing page about the same documented entity first. A separate page is warranted if at least one of these applies.

- The institution produced identifiable records of genealogical value.
- It has a dedicated archival fond.
- It served multiple settlements, populations, or jurisdictions.
- It has a substantial independently documented history.
- Its organizational identity or continuity is difficult to represent within a single settlement chronology.
- Keeping the detailed account in a settlement article creates a meaningful structural or maintenance problem.

Apply the same test to village councils, parishes, monasteries, schools, collective farms, enterprises, and other organizations. Require enough supported material to make the page useful. Apply these criteria to a local branch on its own evidence. Keep an individual house of worship with its congregation for now. A named entity, a new record genre, or the length of a settlement article alone does not require extraction. Add no placeholder pages to complete an entity category. Keep relevant material in existing articles while a separate page is unwarranted or out of scope. Use [curate-articles](../curate-articles/SKILL.md) for authorized structural changes.

## Classify institutional pages

- **Registrars (`content/registrar/`)** cover registration authorities and the institutions responsible for relevant religious or civil records. Use the [local transition to civil registration](../../../REGISTRARS.md#межі-статті) to distinguish the registrar’s earlier functions from the congregation’s later religious life. For Jewish communities and related organizations, apply the [Jewish history placement guide](../jewish-history/references/placement.md).
- **Ghettos** follow the [place and article rules](../../../ORGANIZATIONS.md) in `content/organization/`.
- **Organizations (`content/organization/`)** include institutions such as collective farms, enterprises, and schools. For a standalone article about a village council solely as a governing body outside a registrar history, use this folder and the existing `GovernmentOrganization` type. Use `content/administrative-division/` for a territorial unit as the subject, such as a volost. A territorial unit and its governing body are distinct subjects. Use `content/registrar/` for a documented registrar or institutions meeting the shared article criteria even when their history includes broader government functions. Reuse an existing council page for material about the same council.
- **Village councils** can cover their full documented remit. Include civil acts, household registers, electoral and tax records, other administrative records, chairpersons, secretaries, executive committees, decisions, territorial changes, and relevant fonds as supported. Establish which body created the records and which settlements it served during the relevant years. A later council's jurisdiction cannot establish an earlier registration authority's coverage.
- **Existing `*-civil.md` council pages** retain their routes and may carry this broader council history. Their filename, registrar folder, and `civil-registry` tag reflect the registration function. Keep the historical council as the default subject and title under the [modern administration rules](../../../REGISTRARS.md#сільради-й-сучасні-органи). Handle any approved reclassification or path migration separately through [curate-articles](../curate-articles/SKILL.md), preserving inbound links and public routes through redirects for changed paths.

## Keep settlements useful as research entry points

Use the settlement's own chronology for significant events and their supported local effects. When the detailed account lives elsewhere, keep a concise, sourced summary and a wikilink in that chronology. Preserve the evidence and qualifications for each perspective. Maintain detailed narratives, tables, and archival inventories in their primary homes while retaining the entries and summaries readers need for genealogical discovery and a coherent account of the whole settlement.

Give readers a direct route from the settlement page to every known relevant record category that serves it.

- Confessional registers and related religious records.
- Civil registration records.
- Household registers.
- Censuses and revision lists.
- Relevant archival fonds and cases.
- Other sources about the population, households, or families.

Use the [settlement article structure](../../references/vault-editing.md#settlement-articles) and specialized table conventions. Keep settlement-specific entries where useful. When a fuller inventory lives elsewhere, put a descriptive wikilink on the settlement page that names the record category and points to the relevant section where practical. State applicable dates, coverage, subgroups, and gaps when known. A reader should be able to choose the right records without already knowing which historical authority served the settlement. Link back from institutional pages to the settlements within their documented remit.

Use these existing pages to test placement decisions.

- **Лозова:** `settlement/Lozova.md` links to two Orthodox parish pages, as well as a Catholic parish in Sharhorod, and lists revision cases. Preserve those routes and distinguish the Orthodox parishes' documented coverage. Keep the village's administrative changes in its chronology and use `administrative-division/Lozova-volost.md` for the volost's history and jurisdiction. The cited fond and documented merger with the Teklivka farm make «Прогрес» a candidate for an institutional page. If extracted, keep the cited merger and its locally relevant consequences in both settlement chronologies, with links to the detailed account.
- **Політанки:** `registrar/Politanky-civil.md` already combines civil acts with a section on other records. Use it for documented council offices, decisions, and records. Keep dated changes of affiliation and the local significance of elections in `settlement/Politanky.md`. Assess what the 1927 cards establish before treating a candidate as an officeholder. The Orthodox parish page remains the home of its own clergy and parish registers.
- **Лопатинці:** `registrar/Lopatyntsi-civil.md` is a short council page with an identifiable civil-record inventory. Preserve that route from `settlement/Lopatyntsi.md` alongside parish and archival routes. Attribute the listed cases to the documented authority for those years before drawing conclusions about council continuity. The settlement's economic history stays useful even if the separately listed mill fond later supports an institutional page.
- `organization/Sharhorod-orthodox-monastery.md` is justified by the monastery as a distinct institution, with its brotherhood, property, schools, and institutional history—not by the length of the Sharhorod article. Keep meaningful city milestones and links in Sharhorod; distinguish the Basilian and Orthodox phases and associated schools without assuming their institutional equivalence.
