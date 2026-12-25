<a href="https://csa-admin.org">
  <img title="CSA/ACP/Solawi Admin logo" src="https://csa-admin.org/images/logo-23671d2e.svg" width="100">
</a>

# csa-admin.github.io

Public site for [CSA Admin](https://csa-admin.org). Three locales, one landing page:

| Locale | Path | Demo registration |
| --- | --- | --- |
| EN | `/` | https://admin.csa-admin.org/demo/new |
| FR (ACP) | `/acp/` | https://admin.acp-admin.ch/demo/new |
| DE (Solawi) | `/solawi/` | https://admin.solawi-admin.org/demo/new |

Middleman 4 + Tailwind v4 + Lucide icons (same set as the app). Copy lives in `locales/{en,fr,de}.yml`. Shared layout in `source/_index.erb`.

Terms and the DPA are English only, at `/terms/` and `/dpa/`. Every locale footer links to them.

## Setup

Ruby version is `.ruby-version`. Then:

```sh
bundle install
```

Tailwind is invoked by Middleman’s `external_pipeline` (`tailwindcss-ruby`). You do not run a separate CSS watcher.

## Preview

```sh
bundle exec middleman server
```

Defaults to [http://localhost:4567](http://localhost:4567). With pitchfork's dev proxy (optional), open `https://csa-admin-site.<proxy tld>` (`localhost` by default). Bind to the LAN if you want another device on the page:

```sh
bundle exec middleman server --bind-address 0.0.0.0
```

Livereload is on. Locale switches in development are host-relative (`/`, `/acp/`, `/solawi/`) so Middleman i18n does not rewrite `/solawi/` back onto the current locale.

## Screenshots

Hero mosaic and member-area images live in `source/images/screenshots/` (`{en,fr,de}-{analytics,dashboard,memberships,member-deliveries,member-registration}.webp`). Recapture them against the local demo hosts (mise's dev proxy):

```sh
bin/screenshots
```

Needs `agent-browser`, `cwebp`, and `AUTO_SIGN_IN_ADMIN_EMAIL` on:

| Locale | Admin | Members |
| --- | --- | --- |
| FR | `https://admin.acp-admin.<HOST_SUFFIX>` | `https://membres.acp-admin.<HOST_SUFFIX>` |
| EN | `https://admin.csa-admin.<HOST_SUFFIX>` | `https://members.csa-admin.<HOST_SUFFIX>` |
| DE | `https://admin.solawi-admin.<HOST_SUFFIX>` | `https://mitglieder.solawi-admin.<HOST_SUFFIX>` |

Admin shots are 1440×900 at 2×, member-area shots 1120×800 at 2×, encoded as WebP quality 80. Dashboard uses `?welcome=false` so the demo welcome pane stays out of the mosaic. `HOST_SUFFIX` is required: the local csa-admin host suffix, `csa-admin.<proxy tld>` behind pitchfork's dev proxy (`csa-admin.localhost` by default), e.g. `HOST_SUFFIX=csa-admin.localhost bin/screenshots`. For plain `bin/dev`, use `HOST_SCHEME=http HOST_SUFFIX=csa-admin.localhost:3000`. Prefix it with `<tree>.` to capture against a worktree server. `bin/screenshots members` captures the member area only.

## Build and publish

```sh
bundle exec middleman build
```

Writes `build/` (gitignored). Production adds asset hashes, gzip, directory indexes, and robots/sitemap.

Pushes to `main` deploy via `.github/workflows/deploy.yml` (GitHub Pages + IndexNow ping for `/`, `/acp/`, `/solawi/`). Preview on a feature branch; merge when you want it live.
