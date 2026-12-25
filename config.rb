Dir['./*/*.rb'].each { |file| load file }

# Build-specific configuration
# https://middlemanapp.com/advanced/configuration/#environment-specific-settings
set :url_root, @app.data.site.host

activate :external_pipeline,
         name: :tailwindcss,
         command: build? ? 'tailwindcss -i source/stylesheets/tailwind.css -o source/stylesheets/site.css --minify' : 'tailwindcss -i source/stylesheets/tailwind.css -o source/stylesheets/site.css --watch --minify',
         source: 'source',
         latency: 1

# On the HTTPS dev URL (mise.toml), browsers only allow a plain WebSocket to loopback.
if ENV['WEB_PORT']
  activate :livereload, host: '127.0.0.1', port: ENV['WEB_PORT'].to_i + 10_000
else
  activate :livereload
end
activate :i18n,
         mount_at_root: :en,
         lang_map: { fr: :acp, de: :solawi }

# English legal pages, linked from every locale. Not localized.
page "/terms/index.html", layout: false
page "/dpa/index.html", layout: false

configure :development do
  set :debug_assets, true
end

configure :build do
  set      :asset_host, @app.data.site.host
  set      :relative_links, true
  activate :asset_hash, ignore: %w[images/logo.png]
  activate :directory_indexes
  activate :gzip
  activate :relative_assets
  activate :robots,
           rules: [{ user_agent: '*', allow: %w[/] }],
           sitemap: File.join(@app.data.site.host, 'sitemap.xml')
end

activate :inline_svg

helpers do
  def current_page?(path)
    current_page.url.chomp('/') == path.chomp('/')
  end

  def locale_link_to(text, path, options = {})
    path = "#{path}/" unless path.end_with?('/')
    # Avoid link_to: Middleman i18n rewrites /solawi/ to the current locale.
    href = build? ? "#{data.site.host}#{path}" : path
    content_tag(:a, text, options.merge(href: href))
  end
end
