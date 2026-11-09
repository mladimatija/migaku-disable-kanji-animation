# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- A console warning (once per page) when the failsafe gives up on a card, to make "Migaku changed its markup" easy to spot.

### Changed

- Upgraded every dependency except TypeScript to its latest version, including `@crxjs/vite-plugin` 3 and `@types/chrome` 0.3.
- Patched CRXJS (`patches/`, applied on `npm install`) so its content-script build stops printing an `inlineDynamicImports` warning under Vite 8.

### Fixed

- The content script is no longer listed under `web_accessible_resources`, so Migaku's pages can't fetch it to detect the extension.
- The extension no longer sets a `data-mdka-active` marker on `<html>`.
- `npm run package` no longer needs the `zip` command, so it works on Windows.
- Releases now run the e2e suite and fail if the tag doesn't match `package.json`'s version.

## [1.0.0] - 2026-10-22

### Added

- Kanji cards open in Migaku's font preview instead of the stroke-order drawing animation.
- CSS guard that keeps the drawing hidden until the card has switched, so it never flashes on flip.
- One-second failsafe that restores Migaku's default UI if the "Aa" toggle can't be found.
- Playwright e2e suite with a frame-by-frame flash test.

[Unreleased]: https://github.com/mladimatija/migaku-disable-kanji-animation/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/mladimatija/migaku-disable-kanji-animation/releases/tag/v1.0.0
