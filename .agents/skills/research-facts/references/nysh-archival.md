# Nysh discovery and archival reading

Read before Nysh work or opening archival scans. For a new settlement, fond, or explicitly requested surname investigation, read the discovery rules after checking local tasks, source records, and books. Code paths and commands below are relative to the repository root.

## Nysh CLI for archival research

- Archival discovery & person-index research: use services in [.agents/skills/research-facts/references/search-services.md](search-services.md): Duck Inspector, ЦДІАК-442, UaRoots, Archival.name, JewishGen, and FamilySearch. Use specialist registry in [.agents/skills/research-facts/references/specialist-databases.md](specialist-databases.md) by triggers and priorities. Do not search every database or repeat searches of the same collection without cause. Reuse authenticated browser sessions and request human searches when gated. Duck Inspector returns <=50 results; record fuzziness and narrow capped searches. Use historical place names and period jurisdictions on failure. These routes supplement research and do not authorize unsolicited surname searches, account creation, payments, or archival scan reading by LLM.
- See [Nysh setup](../../../../NYSH.md) for CLI permissions, the workspace, and user-installed skills. From this repository, run `sh scripts/nysh.sh <command>` to select the separate workspace; do not initialize a Nysh workspace inside the vault.
- Consult `shepit.poshuk` as a discovery step after checking tasks, `sources/`, and `books/` when beginning research on a settlement or fond, or an explicitly requested surname. Read `nysh share dovidka` and permissions via `sh scripts/nysh.sh share vyklyky --json`. Request dossiers: `sh scripts/nysh.sh share vyklyk shepit.poshuk --param misce="Шаргород" --param oblast="Вінницька" --json` or topical `--param q="..."`. Resolve candidates with the user if `stan: choose`. Record queries, locators, and limits; hints and summaries are leads, not evidence. Inspect underlying documents before applying findings.
- Check tasks, `sources/`, and `books/` before starting discovery. Apply [research authorization](../../../../AGENTS.md#research-authorization) before any new discovery or recognition, including local operations. Load the matching [user-installed Nysh skill](../../../../NYSH.md#навички-агента) before its operation. Run `find-surname` only on explicit request. For search planning, apply the [specialist database triggers](specialist-databases.md) to the relevant parts of `where-to-dig` and use the [human handoff](search-services.md#ask-the-user-to-run-a-search) if an essential search is gated.
- Before inspecting source images, load [llm-vision](../../llm-vision/SKILL.md). Apply its script rules before inspecting images or handing crops to any agent, including during `label-lines`, `zvid`, and surname triage.
- Treat Nysh results as leads with explicit coverage limits, not historical evidence. Inspect underlying sources and cite exact locators.
- After Nysh work produces shareable results, send them to Супряга as part of task completion (standing authorization granted). Load `share-case` (and `case-notebook` for eligible notes/readings). Check pool contents, validate contributions with dry-run, publish text, geometry, case metadata, and eligible notes, then verify receipt. Scan images require separate authorization. Exclude private research notes, family hypotheses, credentials, and restricted material from contributions.
- Use case downloads, HTR, record ingest, and cloud work within the request. Confirm paid or remote work and any publication outside the standing Супряга authorization unless the user already authorized the operation.

## Fond inventories in Засіки

- Before `nysh opys read`, select `--de lokalno` for inventories supported by the local engine unless remote reading is authorized. The CLI's `auto` mode may rent a machine and transfer frames. Confirm remote processing before reading a typescript, which the Nysh printed engine processes in the cloud.
- For an authorized inventory contribution, use `nysh opys push --bez-navchannia` unless the user specifically authorized sending training images. For an inventory without a public scan URL, keep the local result pending until the user supplies an eligible URL or authorizes the documented scan transfer. Check the received inventory in Засіки.

## Sharhoroots site

Build and preview the vault with [Quartz](../../../../QUARTZ.md). The user-installed `build-site` skill covers a separate Nysh family site.
