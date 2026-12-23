# NSIS Wiki Backup

A backup of content from the [NSIS](https://nsis.sourceforge.io) (Nullsoft Scriptable Install System) wiki:

- [`content/Pages/`](content/Pages): articles.
- [`content/Examples/`](content/Examples): example scripts covering installers, launchers, custom pages and more. Each folder holds one example, with its code and explanation in a `README.md`.
- [`content/FAQ/`](content/FAQ/Readme.md): frequently asked questions.
- [`content/History/`](content/History/Readme.md): NSIS 1.x version history.
- [`public/images/`](content/Files.md): uploaded files and images, listed in [`content/Files.md`](content/Files.md).

[All pages](content/Index/README.md) lists everything. Category, talk and user pages were left out, as were the front, download and release pages, the command reference and plug-in pages.

The wiki is soon to be retired.

## Website

The Markdown files above are also built into an [Astro](https://astro.build) site.

```sh
pnpm install
pnpm dev     # local preview
pnpm build   # static site in dist/
```

The site is mainly a backup for deep links into the wiki, so wiki paths still resolve, including wiki redirects. Pages are grouped by category (`/String_Functions/VersionCompare`), with their wiki path redirecting there; uploaded files that a page uses are served from `/images/...`. The paths of pages that were left out redirect to the Wayback Machine. `src/wiki.json` maps files to those paths. The paths only match exactly when the site is served from a domain's root.
