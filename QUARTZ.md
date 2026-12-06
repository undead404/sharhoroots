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
