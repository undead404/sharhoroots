# Specialist databases and Nysh lookups

Apply the [general database priorities and access rules](../../research-facts/references/specialist-databases.md#select-the-next-useful-route). The access observations below date to 2026-11-15–16.

## Polish publications

Use Polona for relevant Polish press, historical accounts, directories, maps and images, including work on estates, institutions, owners or parishes. Use FBC to locate a holding library when the edition is missing or incomplete, or another institution holds a different relevant publication. For periodicals, check the title, issue and year coverage of Polona and [LIBRARIA](../../research-facts/references/specialist-databases.md#libraria).

### Polona

[Search](https://polona.pl/).

- Polish institutional holdings include material about former Commonwealth lands and Podolia.
- **Results verified.** `Szarogród` returned eight catalogue objects, including books and images. Search, advanced controls, format and availability filters, and OCR-marked objects were visible. Check full-text availability by object. Catalogue search covers object descriptions and any available indexed text.
- Inspect the digitized copy through permitted methods before citing. Preserve object UUID, edition, printed page and holding institution. Count the same edition of a Rolle volume across Polona, Google Books and Internet Archive once when assessing corroboration.

### Federacja Bibliotek Cyfrowych (FBC)

[Portal](https://fbc.pionier.net.pl/) and [operator's service description](https://pionier.net.pl/uslugi/).

- Search across Polish libraries, repositories and museums for material about Poland and historical territories. Check local relevance by object and follow the holding institution's record for the copy and text coverage.
- **Documented and gated.** PIONIER confirms public search. Web retrieval returned 403 and the browser displayed high-load browser verification, leaving live query results unverified. Use the [human handoff](../../research-facts/references/search-services.md#ask-the-user-to-run-a-search) if a focused search would materially help.
- Deduplicate against objects already found in Polona and other repositories.

## Noble families and estates

Use [«Шляхта»](../../research-facts/references/specialist-databases.md#шляхта) for proof-of-nobility and ennoblement case references. When a documented estate owner or noble family's relationships need leads from Polish–Lithuanian–Ruthenian compilations, use the [archived «Genealogie rodów polsko-litewsko-ruskich»](https://web.archive.org/web/20141007014313/http://mariusz.eu.pn/genealogia/index.html). Confirm relationships and the family's connection to the locality in the underlying records.

- **Archived reference verified.** The family and dynasty index and family links loaded. Navigate to the specific family and inspect its references. Coverage of linked pages and access to the live original remain unverified.
- Record the exact family-page URL and its actual replay timestamp. Use names, dates and cited works to identify the sources behind the lineage. Count mirrors of the same compilation once when assessing corroboration.

## Nysh catalogues and source channels

Follow [Nysh setup](../../../../NYSH.md#навички-агента) and the [project's archival rules](../../research-facts/references/nysh-archival.md). In the user-installed `where-to-dig` skill, read the card for the selected channel and the relevant geography or record tradition. Check installed local catalogues with `sh scripts/nysh.sh catalog list` and source channels with `sh scripts/nysh.sh sources`.

| Local lookup after `sh scripts/nysh.sh` | Coverage |
| --- | --- |
| `church find "село"` | Churches around 1772 and information about their registers in B. Shada's database. |
| `map find "село"` | Settlement labels and coordinates from the 1790 manuscript map of Bratslav Voivodeship. |

Use the [additional-source query syntax](../../../../NYSH.md#пошук-у-додаткових-джерелах) for a relevant channel.

| Channel | Query and coverage |
| --- | --- |
| `agad-metryki` | Use the settlement's Polish name in the consolidated AGAD register index. Preserve the parish, years and shelfmark. |
| `agad-osoby` | Use `прізвище @ парафія` for available name indexes in AGAD zespół 301. |
| `sks`, `sks-osoby` | Search the Old Polish court book indexes by settlement or surname, respectively. |

Run name or surname searches in Nysh only on explicit user request. When following an index result, verify the relevant entry in the original record and keep the exact locator.
