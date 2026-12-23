# NSIS Wiki Backup

A backup of content from the [NSIS](https://nsis.sourceforge.io) (Nullsoft Scriptable Install System) wiki:

- [`Examples/`](Examples): example scripts covering installers, launchers, custom pages and more. Each folder holds one example, with its code and explanation in a `README.md`.
- [`FAQ/`](FAQ/Readme.md): frequently asked questions.
- [`History/`](History/Readme.md): NSIS 1.x version history.

These examples originate in the [Code Examples](https://nsis.sourceforge.io/Category:Code_Examples) category of the NSIS wiki, which is soon to be retired.

## Website

The Markdown files above are also built into an [Astro](https://astro.build) site.

```sh
pnpm install
pnpm dev     # local preview
pnpm build   # static site in dist/
```
