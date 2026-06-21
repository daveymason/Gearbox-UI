# frozen_string_literal: true

module GearboxUI
  # Rails engine that adds the bundled Gearbox-UI assets (gearbox.css,
  # gearbox.js, themes/, icons.svg) to the host application's asset path.
  #
  # In a Sprockets app, reference them with:
  #   <%= stylesheet_link_tag "gearbox/gearbox" %>
  #   <%= javascript_include_tag "gearbox/gearbox" %>
  #
  # In a Propshaft app they are served from /assets/gearbox/*.
  class Engine < ::Rails::Engine
    initializer "gearbox_ui.assets" do |app|
      assets_root = GearboxUI.assets_path
      app.config.assets.paths << assets_root if app.config.respond_to?(:assets)

      if app.config.respond_to?(:assets) && app.config.assets.respond_to?(:precompile)
        app.config.assets.precompile += %w[
          gearbox/gearbox.css
          gearbox/gearbox.js
          gearbox/icons.svg
          gearbox/themes/default.css
          gearbox/themes/glass.css
          gearbox/themes/night.css
        ]
      end
    end
  end
end
