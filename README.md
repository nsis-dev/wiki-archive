# NSIS Wiki Backup

A backup of content from the [NSIS](https://nsis.sourceforge.io) (Nullsoft Scriptable Install System) wiki:

- [`content/Pages/`](content/Pages): articles without a category.
- [`content/Plugins/`](content/Plugins/Readme.md): plug-ins.
- [`content/Examples/`](content/Examples): example scripts covering installers, launchers, custom pages and more. Each folder holds one example, with its code and explanation in a `README.md`.
- [`content/FAQ/`](content/FAQ/Readme.md): frequently asked questions.
- [`content/History/`](content/History/Readme.md): NSIS 1.x version history.
- The other folders in [`content/`](content) are wiki categories, each with a `Readme.md` listing its pages.
- [`public/images/`](public/images): uploaded files and images.

The wiki is soon to be retired.

## Website

The Markdown files above are also built into an [Astro](https://astro.build) site, using [Starlight](https://starlight.astro.build).

```sh
pnpm install
pnpm dev     # local preview
pnpm build   # static site in dist/
```

The sidebar is defined in `astro.config.mjs`. Page paths follow the folders in `content/`, such as `/Pages/LogicLib`. Files are served from `/images/...`.
