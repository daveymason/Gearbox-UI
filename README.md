# Gearbox-UI

A minimal, **backend-first** UI toolkit built on **Pico.css**, **HTMX**, and **Alpine.js**.
Plain, readable HTML components a backend developer can copy and understand — no Webpack, no Vite.

```
core/         CSS, JS runtime, and themes (the design system)
  gearbox.css   coherent token layer on top of Pico (maps tokens → --pico-* vars)
  gearbox.js    loads HTMX + Alpine, manages the active theme
  themes/       default.css · glass.css · night.css
  icons.svg     SVG sprite (referenced via <use href="…#icon-…">)
  build.mjs     single esbuild script → dist/gearbox.{css,js} + themes + icons
components/   standalone, copy-paste HTML components (the raw source files)
packages/     ecosystem distributions, each repackaging dist/ (see below)
  ruby/         gearbox_ui — Rails engine gem
  java/         org.gearboxui:gearbox-ui — WebJar
  rust/         gearbox-ui — crate with assets embedded at compile time
scripts/
  sync-assets.mjs   copies built dist/ into each package
index.html    landing page (site root, /)
docs/
  index.html            getting started: install, theming, philosophy (/docs/)
  components/index.html live component gallery (/docs/components/)
  styles.css
```

## Themes

| Theme   | Look |
|---------|------|
| Default | Rails red & Turbo yellow on a clean light surface |
| Glass   | Silver glassmorphism — frosted translucent surfaces, steel-blue accent |
| Night   | Van Gogh "Starry Night" — deep navy, light text, vivid gradient headings |

Switch live from the navbar, or in code: `Gearbox.setTheme('night')`. A theme is one CSS
file that re-declares the Gearbox tokens (`--gb-*`); `gearbox.css` maps those onto the real
Pico custom properties so native Pico elements re-theme too.

## Use it

```html
<link rel="stylesheet" href="https://unpkg.com/@picocss/pico@2.*/css/pico.min.css">
<link rel="stylesheet" href="https://unpkg.com/gearbox-ui/dist/gearbox.css">
<script type="module" src="https://unpkg.com/gearbox-ui/dist/gearbox.js"></script>
```

Then paste any component from `components/`.

## Preview locally

The pages use absolute asset paths, so serve from the repo root:

```bash
python3 -m http.server 8080 --directory .
# Landing page:  http://localhost:8080/
# Docs:          http://localhost:8080/docs/
# Components:     http://localhost:8080/docs/components/
```

## Build

```bash
npm install        # one dev dependency: esbuild
npm run build      # → dist/gearbox.{css,js}, dist/themes/*, dist/icons.svg
npm run dist       # build, then sync dist/ into every package under packages/
```

## Distributions

One source in `core/` + `components/`, built once into `dist/`, then repackaged
per ecosystem. `dist/` and the per-package asset copies are generated (gitignored);
`npm run dist` regenerates them.

| Target  | Package                          | Build                          |
|---------|----------------------------------|--------------------------------|
| npm/CDN | `gearbox-ui`                     | `npm run build` → `npm pack`   |
| Ruby    | `gearbox_ui` (Rails engine)      | `cd packages/ruby && gem build gearbox_ui.gemspec` |
| Java    | `org.gearboxui:gearbox-ui` (WebJar) | `cd packages/java && ./build.sh` (or `mvn package`) |
| Rust    | `gearbox-ui` (crate)             | `cd packages/rust && cargo build` |

Always run `npm run dist` first so each package has fresh assets. These ship the
raw assets; component-level wrappers (ViewComponent, Thymeleaf fragments) are a
later phase. See each `packages/*/README.md` for usage.
