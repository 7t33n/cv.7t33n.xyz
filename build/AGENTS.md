# BUILD — SSG ENGINE

**Generated:** 2026-09-02 · commit 8c01c23

## OVERVIEW

Hand-rolled static site generator. Project-level info (commands, stack, content editing) → root AGENTS.md.

## PIPELINE (`build.ts`)

1. `validateConfig` — contentDir/publicDir/template must exist, else throw
2. `rm -rf dist/` + recreate
3. `findFiles(content/, ".tsx")` — every TSX file is a page
4. Per page: dynamic import → `mod.default` (Page) → `renderChild(jsx(Page, {}))` → HTML
5. `loadTemplate(public/index.html)` — `{{flat.dot}}` replacement (content + spread of `mod.meta`)
6. `processAssets()` — parse link/img/script tags → DependencyGraph → CSS/SVG inline
7. `@minify-html/node` minify → `dist/<name>.html` (subdir structure of content/ preserved)
8. `copyFiles` — handler-declared `outputPath`s copied from public/ → dist/
9. `compressHtmlOutputs` — brotli q11 per page; **throws if page > 14KB** (`FIRST_PACKET_BUDGET`, core/compression.ts)

## WHERE TO LOOK

| Concern | File |
|---------|------|
| Pipeline order / hardcoded config | `build.ts` (config literal inside `build()`) |
| JSX createElement / type defs | `jsx/jsx-runtime.ts`, `jsx/types.ts` |
| HTML rendering + escaping | `jsx/render.ts` (VOID_ELEMENTS, Raw, dangerouslySetInnerHTML, style obj → string) |
| Resource discovery (regex, no DOM) | `parsers/html.parser.ts` (link/img/script), `parsers/css.parser.ts` (url/@import) |
| Asset strategy chain | `handlers/*.handler.ts` — order `[CSS, SVG, Static]`, first `canHandle()` wins |
| Recursive deps + SVG-in-CSS rewrite | `core/dependency-graph.ts` |
| CSS minify (lightningcss) | `utils/cssRuntime.ts` |
| Relative url() rewrite for inlined CSS | `parsers/css.parser.ts` → `updateCSSPaths` |
| Brotli + packet budget gate | `core/compression.ts` |
| Template `{{var}}` engine | `utils/template.utils.ts` (`flattenObject`) |

## HANDLER CONTRACT

`BaseHandler` abstract → `canHandle()` + `process()` → `ProcessResult`:
- `content` — inline into HTML (CSS → `<style>`, SVG → data-URI)
- `outputPath` — copy file to dist/
- `dependencies` — DependencyGraph recurses into these (e.g. CSS `url()` refs → SVGs get base64-inlined back into the CSS that references them via `reverseDependencies`)

## SUBDIR INVENTORY

- `components/` — 10 presentational TSX + barrel; consumed by content/, not by engine internals
- `core/` — `asset-processor` (orchestrates graph + HTML rewrite), `dependency-graph`, `compression`
- `handlers/` — CSS (inline/copy by media), SVG (svgo optimize), Static (catch-all copy by extension list)
- `jsx/` — zero-dep runtime; `jsx-dev-runtime` is just `jsxDEV = jsx`
- `parsers/` — regex-based by design
- `utils/` — `fs.utils` (findFiles/fileExists/copyDirectory), `template.utils`, `cssRuntime`

## ENGINE CONVENTIONS

- External (`http(s)://`) and template-variable (`{{...}}`) hrefs skipped by asset processor
- CSS inlined only when media absent/`screen`/`all`; `print` copied to dist instead
- Per-file errors are caught + logged, build continues; only config validation and packet-budget overflow fail the build

## ANTI-PATTERNS

- Don't add DOM/AST parser deps — parsers are intentionally regex-based
- Don't reorder handler chain — Static is the catch-all fallback (its ext list defines what gets copied)
- Don't emit/inline scripts — zero-JS invariant; scripts are parsed but no handler inlines them
- `renderChild` escapes ALL strings by default — only `Raw`/`dangerouslySetInnerHTML` bypass; never loosen this
