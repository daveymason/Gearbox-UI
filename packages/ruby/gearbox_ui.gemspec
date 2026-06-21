# frozen_string_literal: true

require_relative "lib/gearbox_ui/version"

Gem::Specification.new do |spec|
  spec.name        = "gearbox_ui"
  spec.version     = GearboxUI::VERSION
  spec.authors     = ["Davey Mason"]
  spec.summary     = "Backend-first UI toolkit (Pico.css + HTMX + Alpine.js) packaged as a Rails engine."
  spec.description = "Ships the Gearbox-UI assets (gearbox.css, gearbox.js, themes, icon sprite) " \
                     "as a Rails engine so they are served from your asset pipeline."
  spec.homepage    = "https://github.com/daveymason/Gearbox-UI"
  spec.license     = "MIT"
  spec.required_ruby_version = ">= 3.0"

  spec.metadata = {
    "source_code_uri" => "https://github.com/daveymason/Gearbox-UI",
    "bug_tracker_uri" => "https://github.com/daveymason/Gearbox-UI/issues"
  }

  # The assets under vendor/assets are synced from dist/ by `npm run dist`
  # before packaging; they are generated, not checked in.
  spec.files = Dir[
    "lib/**/*.rb",
    "vendor/assets/**/*",
    "README.md"
  ]
  spec.require_paths = ["lib"]
end
