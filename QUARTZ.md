# Quartz maintenance

This site uses [Quartz **5.3.1**](https://github.com/jackyzha0/quartz/releases/tag/v5.3.1),
based on upstream commit `5a740b3ae06569c5d67a911fcd58cb1353db8110`.

- Site settings, plugin options, and layout: `quartz.config.yaml`.
- Frontmatter, draft filtering, link resolution, the sitemap, and RSS use
  Quartz's built-in processing.
- The browser starts the shared search, Explorer, and graph index request at low
  priority. Production HTML points to `static/content-index/<hash>.json`, which
  Cloudflare Pages caches for a year using `content/_headers`. Preview builds
  and the fallback for stale HTML use `static/contentIndex.json`.
- Typography uses `configuration.theme`. The separate built-in fonts emitter
  is disabled to keep that typography path.
- `quartz.ts` loads the site configuration, defines the Explorer sort order,
  and registers the site's mobile Explorer and footnote resources.
- The footnote disclosure wraps the generated ordered list at render time,
  after Quartz scopes transcluded IDs. The SPA router reveals it before scrolling
  to a footnote fragment. The original note content is present in the emitted HTML.
- The footnote preview reads the current document's `data-footnote-ref` and
  `data-footnotes` markup, including IDs scoped by Quartz for transclusions.
  When updating Quartz or the Markdown converter, verify those attributes and
  the `prenav` / `nav` events used to manage the preview.
- Community plugins are npm dependencies, pinned by `package-lock.json`.
- The local map plugin lives in `plugins/places-map`; `npm ci` builds it through
  `prepare`. Its component remains in `quartz/components/PlacesMap.tsx`.
- Local structured metadata uses `StructuredData.tsx` in `Head.tsx`, with the
  existing Schema.org types and frontmatter validation.
- Ukrainian UI adapters live in `quartz/localization/`, enabled by `quartz.ts`
  for `uk-UA`. They use transformer, page-generator, resource, and frame APIs;
  community packages are not patched. Tag labels in `uk.ts` affect display only:
  frontmatter, search index tags, filenames, and `/tags/<id>` routes stay canonical.
  Add a Ukrainian label there when introducing a new tag (tests check coverage).
- The core locale file is not a shared override for npm plugins: each community
  package bundles its own locale resources. Current gaps include the Markdown
  converter's `Footnotes`/back-reference defaults, Obsidian's automatic callout
  titles, search messages and SVG title, and graph/breadcrumb accessibility labels.
  The adapter supplies a Ukrainian default callout title when the author
  leaves it blank. For figure images it uses the existing caption when the
  Markdown renderer supplies an empty alt or falls back to the embed filename.
- The Ukrainian frame retains the default layout, translating rendered component
  output on the server (including nested tag/folder lists). A small search DOM
  adapter handles dynamic messages and tag suggestions across SPA navigation;
  `data-tag` and `#<canonical-id>` query tokens keep the search plugin's semantics.
  Its canonical ghost completion is hidden because suggestions have display labels.
  Leaflet controls use its own options and popup event for Ukrainian labels.
- `content/_redirects` preserves old mixed-case URLs and existing renamed routes.
  Quartz 5 emits lowercase canonical URLs; wikilinks retain their source filenames.
  The alias plugin also generates case redirects on case-sensitive build systems.
  Keep permanent moves explicit with status `301`; Cloudflare defaults to `302`.
  Alias HTML intentionally uses `noindex` and must stay out of the sitemap.

Use Node.js 22.22 or newer and npm 10.9.2 or newer. The `.node-version` file pins
the build runtime to Node.js 22.23.4.

```sh
npm ci
npm run build
npm run docs
```

`npm run build` publishes the `content/` vault to `public/`. `npm run docs` previews
that same vault, using polling to avoid macOS file-watcher limits. Hosts can continue using `npx quartz build` after `npm ci`;
all community plugins are installed by npm and the engine links the local plugin.
Do not disable install scripts without running `npm run build:plugins` separately.

Run `npm run check` for frontmatter validation, tests, TypeScript, and formatting.
After a full build, run `node scripts/check-indexing.mjs public` to check sitemap
pages for missing HTML, indexing exclusions, and conflicts with redirect rules.
This checks local output; verify HTTP status codes and headers after deployment.
After a full build, also run `npm run check:localization`. This checks sitemap,
tag, and error pages, including the regression article
`/registrar/sloboda-sharhorodska-orthodox-marymas`, for Ukrainian labels, dates,
HTML language/direction, accessibility labels, footnote disclosures, and stable
tag/footnote identifiers.
Repository-wide Prettier validation also reports pre-existing formatting issues
outside Quartz. Keep unrelated formatting changes out of an engine upgrade.

[Upstream upgrade notes](https://quartz.jzhao.xyz/upgrading)

## Content schema validation

The [schema registry](scripts/content-schemas.ts) maps the first directory
segment below `content/` to its ordered H2 whitelist. Nested files inherit that
directory's schema. Root-level content files and unregistered directories are
outside this validator's scope. YAML `type` describes the entity and is checked
separately by `npm run lint:frontmatter`.

A [composite registrar](REGISTRARS.md#назва-й-метадані) uses the same
directory order and required first H2. Religious and civil indexes can coexist.
Registrar aliases belong to the WebPage, while the named council or executive body is a `GovernmentOrganization` in [structured data](quartz/components/StructuredData.tsx).
Review provenance, dates and institutional links editorially.

| Directory under `content/` | H2 headings in order                                                                                                                                                                                  | Contributor guide                               |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `administrative-division/` | Актові записи (РАЦС) → Переписи та ревізії → Дотичні фонди → Дотичні справи → Історія → Посилання та література                                                                                       | [Administrative areas](ADMINISTRATIVE-AREAS.md) |
| `organization/`            | Дотичні фонди → Дотичні справи → Історія → Посилання та література                                                                                                                                    | [Organizations](ORGANIZATIONS.md)               |
| `registrar/`               | **Територія** (required) → Метричні книги → Актові записи (РАЦС) → Сповідні розписи → Переписи та ревізії → Погосподарські книги → Дотичні фонди → Дотичні справи → Історія → Посилання та література | [Registrars](REGISTRARS.md)                     |
| `settlement/`              | Реєстратори → Адміністративна належність → Переписи та ревізії → Історія → Дотичні фонди → Дотичні справи → Посилання та література                                                                   | [Settlements](SETTLEMENTS.md)                   |

Use the table as an ordering reference. Headings are optional unless marked
required. The settlement schema places `Історія` before both `Дотичні фонди`
and `Дотичні справи`. The other registered directories place `Історія` after
those archival sections. Each H2 that appears must match the listed heading,
appear once, and contain meaningful content directly or in subsections.
Introductory content may precede the first H2. A file in `registrar/` must
include a nonempty `Територія` as its first H2. The collection overview
`content/registrar/index.md` is exempt from this schema. Subsections can use arbitrary
names and successive heading levels within an H2. Quartz generates `Примітки`
from Markdown footnotes.

The validator reads the authored Markdown AST and reports violations. Editors
apply the [shared editorial principles](EDITORIAL.md#структура-статей), including
historical chronology, factual accuracy, source relevance, and entity identity.
To add a schema, register its directory and ordered `sections`, list mandatory
headings in `requiredSections`, and add focused fixtures.

| Command                                            | Scope and file version                                                                                                                                         |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint:content-schema -- --changed`         | Default. Working-tree versions of staged or unstaged additions, modifications, and renames, plus untracked Markdown under `content/` that Git does not ignore. |
| `npm run lint:content-schema -- FILE [FILE...]`    | Working-tree versions of the specified Markdown files under `content/`.                                                                                        |
| `npm run lint:content-schema -- --staged`          | Index blobs for staged additions, modifications, and renames.                                                                                                  |
| `npm run lint:content-schema -- --range BASE HEAD` | Blobs from `HEAD` (or the supplied end revision) selected by comparing the two Git trees.                                                                      |
| `npm run lint:content-schema -- --all`             | Explicit audit of all working-tree Markdown under `content/`, including legacy articles.                                                                       |

Every mode is scoped to Markdown under `content/`. Explicit paths must stay
inside that directory, and working-tree checks skip symlink targets outside it.
Each selected file is checked in full under its destination directory's schema.
Changed-file modes skip deletions. A move into an unregistered directory falls
outside editorial validation. Editorial validation still checks the parsed body
when frontmatter is missing, malformed, or declares an unsupported type.

`npm run check` includes the working-tree check. The Husky pre-commit hook
checks the index before running lint-staged and blocks the commit on a schema
error. The `--range` mode checks committed changes in automated environments.
Untouched legacy violations appear in the read-only audit. The working-tree,
index, and Git-range checks enforce the full structure of each selected article.
