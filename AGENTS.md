# PROJECT KNOWLEDGE BASE

**Generated:** 2026-09-02
**Commit:** 8c01c23
**Branch:** main

## OVERVIEW

Static CV/portfolio site for Dmitry Kulikov (cv.7t33n.xyz). Hand-rolled Bun + TypeScript static site generator: TSX components render to HTML at build time; zero client-side JS ships.

## STRUCTURE

```
cv.7t33n.xyz/
├── build/           # SSG ENGINE SOURCE (not build output!) → see build/AGENTS.md
│   ├── components/  # resume UI components (TSX)
│   ├── core/        # asset pipeline, dependency graph, brotli budget
│   ├── handlers/    # per-type asset handlers (css/svg/static)
│   ├── jsx/         # bespoke JSX runtime — NOT React
│   ├── parsers/     # regex HTML/CSS resource extraction
│   └── utils/       # fs, template placeholders, lightningcss wrapper
├── content/         # PAGES: one .tsx = one .html in dist/
├── public/          # static shell: index.html template, css/, assets/
└── dist/            # generated output — wiped on every build
```

## WHERE TO LOOK

| Task | Location | Notes |
|------|----------|-------|
| Edit resume data/text | `content/locale.json` | en + ru; typed via `as Locale` |
| Add page/language | `content/<name>.tsx` | default-export `Page` + named `meta` → `dist/<name>.html` |
| Change HTML shell/meta tags | `public/index.html` | `{{dot.notation}}` placeholders |
| Styling | `public/css/style.css`, `print.css` | inlined at build when media screen/all |
| Component markup | `build/components/` | Layout, Resume, Header, Main, Footer, Spoiler, NoPrint, Quote, Company, Role |
| Build pipeline / build config | `build/build.ts` | config hardcoded in `build()` |
| Asset handling rules | `build/handlers/`, `build/core/` | see build/AGENTS.md |

## CODE MAP

Refs unmeasured (no TS LSP/codegraph available); centrality is qualitative.

| Symbol | Type | Location | Role |
|--------|------|----------|------|
| `build()` | fn | `build/build.ts:131` | entry (package.json main); orchestrates pipeline |
| `renderChild()` | fn | `build/jsx/render.ts:119` | VNode tree → HTML string; escapes text |
| `jsx`/`jsxs` | fn | `build/jsx/jsx-runtime.ts:7` | createElement; auto-imported by react-jsx transform |
| `jsxDEV` | fn | `build/jsx/jsx-dev-runtime.ts:3` | re-export of `jsx` for dev transform |
| `Fragment` | symbol | `build/jsx/jsx-runtime.ts:5` | fragment marker |
| `Raw`/`RAW` | fn/symbol | `build/jsx/render.ts:23,21` | unescaped-HTML escape hatch |
| `processAssets()` | fn | `build/core/asset-processor.ts:11` | parse HTML → DependencyGraph → inline CSS/SVG |
| `DependencyGraph` | class | `build/core/dependency-graph.ts:4` | recursive resource processing; SVG base64 rewrite in CSS |
| `compressHtmlOutputs()` | fn | `build/core/compression.ts:24` | brotli q11; FAILS build over 14KB/page |
| `loadTemplate()` | fn | `build/utils/template.utils.ts:24` | flattens object → replaces `{{key}}` |
| `CSSHandler`/`SVGHandler`/`StaticHandler` | class | `build/handlers/*.handler.ts` | asset strategy chain |
| `parseHTML()` | fn | `build/parsers/html.parser.ts:3` | regex-extract link/img/script tags |
| `Page` + `meta` | exports | `content/index.tsx`, `content/ru.tsx` | page entries |

## CONVENTIONS

- Path alias `@/*` → `./build/*` (tsconfig)
- TSX compiles `jsx: react-jsx` with `jsxImportSource: @/jsx` — custom runtime, NOT React
- Strict TS, ES2021 target, ESM only
- Engine modules kebab-case (`asset-processor.ts`); components PascalCase; handlers `<name>.handler.ts`
- Barrel exports: `components/index.tsx`, `handlers/index.ts`
- Type-aware eslint only on `build/**` + `content/**`; `public/assets/` lint-ignored

## ANTI-PATTERNS (THIS PROJECT)

- NEVER import React/preact — runtime is `@/jsx`; react-jsx auto-imports it
- NEVER ship client-side JS — core invariant: 0 JS in dist/
- NEVER hand-edit `dist/` — regenerated (`rm -rf`) every build
- `Raw`/`dangerouslySetInnerHTML` bypass HTML escaping — trusted markup only
- No `any`/type suppressions — type-checked lint enforced

## UNIQUE STYLES

- Content pages: default-export component + named `meta` (PageMeta) consumed as template vars
- `locale.json` cast `as Locale` — single source for en/ru resume content
- Handler chain order fixed: `[CSSHandler, SVGHandler, StaticHandler]` — first `canHandle()` wins
- CSS media `print` NOT inlined (copied to dist); media absent/screen/all inlined into `<style>`
- SVG: utf8 data-URI in `<img src>`, base64 data-URI in CSS `url()`
- `alwaysCopy`: robots.txt, sitemap.xml, site.webmanifest → dist root

## COMMANDS

```bash
bun install
bun run build          # SSG → dist/
bun run build:watch    # rebuild on change
bun run serve:dist     # bun serve dist -p 3000
bun run typecheck      # tsc --noEmit
bun run eslint         # eslint .
bun run eslint:fix
```

## COMMIT RULES (FOR AGENTS)

Full rules live in `.opencode/skills/commit-rules/SKILL.md` (auto-loads on commit intent in opencode). Essentials: never commit without explicit user request; verify `typecheck && eslint && build` first; message = `type: lowercase imperative summary` (subject-only, ≤72 chars); stage explicitly by path; content edits separate from engine changes.

## NOTES

- `build/` = engine source; `dist/` = output. Naming counterintuitive — don't confuse.
- Build config hardcoded in `build/build.ts` (contentDir, publicDir, outDir, templateFile, alwaysCopy) — no env vars
- NO tests, NO CI config in repo; verification = typecheck + eslint + build (build self-validates via first-packet budget gate)
- Single runtime dep: svgo; lightningcss + @minify-html/node are devDeps used at build time
- Deploy: external static hosting; remote `github.com:7t33n/cv.7t33n.xyz`
