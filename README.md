# NSIS Wiki Backup

An archive of the old [NSIS](https://nsis.sourceforge.io) (Nullsoft Scriptable Install System) wiki, which is soon to be retired.

> [!CAUTION]
> Much of this is out of date or no longer relevant. Pages are kept largely as they were written, so check what you find against the [NSIS Users Manual](https://nsis.sourceforge.io/Docs/) and test code before you ship it.

This is not the new NSIS website, which is still work in progress.

## Contents

- [`content/Pages/`](content/Pages): articles not filed under a category folder.
- [`content/Plugins/`](content/Plugins/Readme.md): plug-ins.
- [`content/Examples/`](content/Examples): example scripts covering installers, launchers, custom pages and more. Each folder holds one example, with its code and explanation in a `README.md`.
- [`content/FAQ/`](content/FAQ/Readme.md): frequently asked questions.
- [`content/History/`](content/History/Readme.md): NSIS 1.x version history.
- The other folders in [`content/`](content) are wiki categories, each with a `Readme.md` listing its pages.
- [`public/images/`](public/images): uploaded files and images.

Each page ends with links to its source on the wiki and in the Wayback Machine. Command reference pages, user and talk pages, and page histories are not included.

## Website

The Markdown files above are also built into an [Astro](https://astro.build) site, using [Starlight](https://starlight.astro.build).

```sh
pnpm install
pnpm dev     # local preview
pnpm build   # static site in dist/
```

The sidebar is defined in `astro.config.mjs`. Page paths follow the folders in `content/`, such as `/Pages/LogicLib`. Files are served from `/images/...`.
