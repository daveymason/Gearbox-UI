# gearbox_ui (Ruby gem)

Ships the [Gearbox-UI](https://github.com/daveymason/Gearbox-UI) assets as a Rails
engine, so the CSS / JS / themes / icon sprite are served from your asset pipeline.

## Install

```ruby
# Gemfile
gem "gearbox_ui"
```

## Use

```erb
<%# in your layout's <head> %>
<%= stylesheet_link_tag "https://unpkg.com/@picocss/pico@2.*/css/pico.min.css" %>
<%= stylesheet_link_tag "gearbox/gearbox" %>
<%= javascript_include_tag "gearbox/gearbox", type: "module" %>
```

Then paste any component from the [`components/`](https://github.com/daveymason/Gearbox-UI/tree/main/components)
directory into your views.

## Building the gem locally

The assets live in `vendor/assets/gearbox` and are generated from the repo's
`dist/` — they are **not** checked in. From the repo root:

```bash
npm run dist                 # build dist/ and sync into every package
cd packages/ruby
gem build gearbox_ui.gemspec
```

> Component-level view helpers (e.g. `GearboxUI::Card`) are a later phase; this
> release packages the raw assets.
