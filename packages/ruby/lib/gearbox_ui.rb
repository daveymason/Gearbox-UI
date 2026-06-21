# frozen_string_literal: true

require_relative "gearbox_ui/version"

module GearboxUI
  class Error < StandardError; end

  # Absolute path to the directory that holds the vendored assets
  # (vendor/assets/gearbox), synced from the repo's dist/ by `npm run dist`.
  def self.assets_path
    File.expand_path("../vendor/assets", __dir__)
  end

  # Names of the stylesheets/scripts shipped with the gem, relative to the
  # asset root — handy for host apps that wire assets up manually.
  def self.asset_manifest
    {
      css: "gearbox/gearbox.css",
      js: "gearbox/gearbox.js",
      icons: "gearbox/icons.svg",
      themes: {
        default: "gearbox/themes/default.css",
        glass: "gearbox/themes/glass.css",
        night: "gearbox/themes/night.css"
      }
    }
  end
end

# The Rails engine is optional — only load it when Rails is present so the
# gem can still be required in plain-Ruby contexts (tooling, tests).
require_relative "gearbox_ui/engine" if defined?(Rails::Engine)
