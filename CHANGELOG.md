# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

## [0.1.0] - 2026-12-07

### Added

- `QrCode` moved here from `@momo-framework/ui` 0.17 with `uqr`, so the kit no longer loads it in every app.
- `qrSvg(text, options)` and `qrMatrix(text, correction, margin)`: the code as a string and as one SVG path, without Vue.
- `@momo-framework/qrcode/nuxt`: the Nuxt module; it needs `@momo-framework/nuxt` and registers the code with the prefix of the kit and its styles.
- Storybook with every variant at https://momo-framework.github.io/ui-qrcode/.
