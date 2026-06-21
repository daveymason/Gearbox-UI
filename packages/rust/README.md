# gearbox-ui (Rust crate)

Embeds the [Gearbox-UI](https://github.com/daveymason/Gearbox-UI) assets
(`gearbox.css`, `gearbox.js`, the icon sprite, and the themes) into your binary,
so a Rust web service can serve them with no filesystem or CDN dependency.

## Use

```toml
# Cargo.toml
[dependencies]
gearbox-ui = "0.1"
```

```rust
use axum::{routing::get, Router, http::header, response::IntoResponse};

async fn asset(axum::extract::Path(path): axum::extract::Path<String>) -> impl IntoResponse {
    match gearbox_ui::get(&path) {
        Some(a) => ([(header::CONTENT_TYPE, a.content_type)], a.bytes).into_response(),
        None => axum::http::StatusCode::NOT_FOUND.into_response(),
    }
}

let app: Router = Router::new().route("/gearbox/{*path}", get(asset));
// → GET /gearbox/gearbox.css, /gearbox/themes/night.css, …
```

## Build

The embedded assets live in `assets/` and are synced from the repo's `dist/` —
they are **not** checked in. From the repo root:

```bash
npm run dist                  # build dist/ and sync into every package
cd packages/rust
cargo build
```
