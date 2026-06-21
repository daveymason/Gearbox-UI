//! Gearbox-UI assets, embedded at compile time.
//!
//! This crate carries the built Gearbox-UI assets (`gearbox.css`, `gearbox.js`,
//! the icon sprite, and the themes) as byte slices baked into the binary, so a
//! Rust web service can serve them with no filesystem or CDN dependency.
//!
//! The asset bytes are pulled from `assets/`, which is synced from the repo's
//! `dist/` by `npm run dist`. Build the crate after syncing.
//!
//! # Example (Axum)
//!
//! ```ignore
//! use axum::{routing::get, Router, http::header, response::IntoResponse};
//!
//! async fn asset(path: axum::extract::Path<String>) -> impl IntoResponse {
//!     match gearbox_ui::get(&path) {
//!         Some(a) => ([(header::CONTENT_TYPE, a.content_type)], a.bytes).into_response(),
//!         None => axum::http::StatusCode::NOT_FOUND.into_response(),
//!     }
//! }
//!
//! let app: Router = Router::new().route("/gearbox/{*path}", get(asset));
//! ```

/// The version of the bundled assets.
pub const VERSION: &str = "0.1.0";

/// A single embedded asset: its path (relative to the asset root), the MIME
/// type to serve it with, and its raw bytes.
#[derive(Debug, Clone, Copy)]
pub struct Asset {
    /// Path relative to the asset root, e.g. `"gearbox.css"` or `"themes/night.css"`.
    pub path: &'static str,
    /// The `Content-Type` to serve this asset with.
    pub content_type: &'static str,
    /// The asset's bytes, embedded at compile time.
    pub bytes: &'static [u8],
}

/// Every asset shipped with this crate.
pub static ASSETS: &[Asset] = &[
    Asset {
        path: "gearbox.css",
        content_type: "text/css; charset=utf-8",
        bytes: include_bytes!("../assets/gearbox.css"),
    },
    Asset {
        path: "gearbox.js",
        content_type: "text/javascript; charset=utf-8",
        bytes: include_bytes!("../assets/gearbox.js"),
    },
    Asset {
        path: "icons.svg",
        content_type: "image/svg+xml",
        bytes: include_bytes!("../assets/icons.svg"),
    },
    Asset {
        path: "themes/default.css",
        content_type: "text/css; charset=utf-8",
        bytes: include_bytes!("../assets/themes/default.css"),
    },
    Asset {
        path: "themes/glass.css",
        content_type: "text/css; charset=utf-8",
        bytes: include_bytes!("../assets/themes/glass.css"),
    },
    Asset {
        path: "themes/night.css",
        content_type: "text/css; charset=utf-8",
        bytes: include_bytes!("../assets/themes/night.css"),
    },
];

/// Look up an embedded asset by its path, tolerating a leading slash.
pub fn get(path: &str) -> Option<&'static Asset> {
    let needle = path.trim_start_matches('/');
    ASSETS.iter().find(|a| a.path == needle)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn finds_css_with_and_without_slash() {
        assert!(get("gearbox.css").is_some());
        assert!(get("/gearbox.css").is_some());
    }

    #[test]
    fn finds_nested_theme() {
        assert_eq!(get("themes/night.css").unwrap().content_type, "text/css; charset=utf-8");
    }

    #[test]
    fn missing_returns_none() {
        assert!(get("nope.txt").is_none());
    }

    #[test]
    fn css_is_non_empty() {
        assert!(!get("gearbox.css").unwrap().bytes.is_empty());
    }
}
