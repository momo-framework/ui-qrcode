# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.3.0] - 2026-12-22

### Added

- `QrError` with `problem` `length` or `margin`, thrown by `qrMatrix` and `qrSvg`; the event `error` and the part `message` of `QrCode`.

### Changed

- The Nuxt module needs `@momo-framework/nuxt` 0.12 and shares its base with the other packages of the kit. `@nuxt/kit` is no longer installed with the package, so an app on plain Vue gets no Nuxt.
- Works with `@momo-framework/ui` 0.21 and 0.22.
- `margin` takes a whole number from 0 to 64. A negative, fractional or endless one throws instead of drawing a broken SVG.
- The package no longer holds source maps, so the archive is 22 KB instead of 25 KB. The sources are in the repository under the tag of the release.

### Fixed

- `styles: false` of the Nuxt module leaves out the CSS of the package, and `styles: true` keeps it with `unstyled: true` of the kit. The option used to do nothing.
- A text too long for a QR code no longer breaks the page: `QrCode` shows a message in its place, in English, Russian or Armenian.

## [0.2.1] - 2026-12-08

### Changed

- Works with `@momo-framework/ui` 0.20: the peer range takes `^0.20.0` too.
- The logo in the READMEs is the mark of Momo again, `png/mark/momo-mark-480.png` from `momo-framework/design-assets`.

### Fixed

- Storybook opens the stories on the colours of the preset again: Primary and Surface start on `default` and switch the colours of the components. `noir` and `neutral` stay in the sidebar, the toolbar and the docs pages of Storybook.

## [0.2.0] - 2026-12-07

### Added

- The skill `momo-qrcode` for AI agents in `dist/skills/momo-qrcode`, installed by `momo-ui-skills` of the kit. The note of each component sits next to it in `src/components/<Name>.md`, the build adds the API from the code.

### Changed

- Storybook opens on neutral greys and a black primary colour, shows the drawn logo of Momo, and the Language switch translates Storybook itself into Russian.
- Works with `@momo-framework/ui` 0.19.

## [0.1.0] - 2026-12-07

### Added

- `QrCode` moved here from `@momo-framework/ui` 0.17 with `uqr`, so the kit no longer loads it in every app.
- `qrSvg(text, options)` and `qrMatrix(text, correction, margin)`: the code as a string and as one SVG path, without Vue.
- `@momo-framework/qrcode/nuxt`: the Nuxt module; it needs `@momo-framework/nuxt` and registers the code with the prefix of the kit and its styles.
- Storybook with every variant at https://momo-framework.github.io/ui-qrcode/.
