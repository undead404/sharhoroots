# Quartz maintenance

This site uses [Quartz **5.3.1**](https://github.com/jackyzha0/quartz/releases/tag/v5.3.1),
based on upstream commit `5a740b3ae06569c5d67a911fcd58cb1353db8110`.

- Site settings, plugin options, and layout: `quartz.config.yaml`.
- Frontmatter, draft filtering, link resolution, the sitemap, and RSS use
  Quartz's built-in processing.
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

The [schema registry](scripts/content-schemas.ts) maps supported frontmatter
types to structural rules. The `sections` array lists H2 headings in canonical
order. Set `required: true` for mandatory entries. The schema controls arbitrary
H2s, uniqueness, section content, heading hierarchy, and forbidden headings.
To add a schema, register its type in [the vault's type list](quartz/schemaOrgTypes.ts)
if needed and add an entry to the registry. A schema can supply a `validate`
function that accepts the authored Markdown AST and returns violations with
messages and optional source lines. Add focused fixtures for the new rules.

Only `AdministrativeArea` currently has a schema. The
[administrative area guide](ADMINISTRATIVE-AREAS.md) defines its five optional H2
headings and the editorial rules for their contents. Validation reads
the authored Markdown AST. Editors verify topical placement, archival sorting,
chronology, and historical claims against sources.

| Command                                            | Scope and file version                                                                                                                                         |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint:content-schema -- --changed`         | Default. Working-tree versions of staged or unstaged additions, modifications, and renames, plus untracked Markdown under `content/` that Git does not ignore. |
| `npm run lint:content-schema -- FILE [FILE...]`    | Working-tree versions of the specified Markdown files under `content/`.                                                                                        |
| `npm run lint:content-schema -- --staged`          | Index blobs for staged additions, modifications, and renames.                                                                                                  |
| `npm run lint:content-schema -- --range BASE HEAD` | Blobs from `HEAD` (or the supplied end revision) selected by comparing the two Git trees.                                                                      |
| `npm run lint:content-schema -- --all`             | Explicit audit of all working-tree Markdown under `content/`, including legacy articles.                                                                       |

Every mode is scoped to Markdown under `content/`. Explicit paths must stay
inside that directory, and working-tree checks skip symlink targets outside it.
Each selected file is checked in full. Deletions are skipped in changed-file
modes, and rename diagnostics use the destination path. If a type declaration
becomes unreadable or unsupported, the check uses the relevant prior Git
version to determine whether the file previously had a registered type. If Git
cannot identify the old path of a rename, the destination appears as an addition.
An unreadable addition fails the type check, so a rename cannot evade validation
by breaking its frontmatter. An explicit correction to another supported entity
type uses that type's current schema, if registered.

`npm run check` includes the working-tree check. The Husky pre-commit hook
checks the index before running lint-staged and blocks the commit on a schema
error. Untouched legacy violations appear in the audit without blocking
changed-file checks.
