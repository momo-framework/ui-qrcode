<div align="center">
  <img src="https://raw.githubusercontent.com/momo-framework/design-assets/main/png/mark/momo-mark-480.png" height="144px" alt="Momo">
  <h1>
    @momo-framework/qrcode
  </h1>
</div>

<div align="center">

  <a href="https://github.com/momo-framework/ui-qrcode/actions/workflows/ci.yml">
    <img src="https://github.com/momo-framework/ui-qrcode/actions/workflows/ci.yml/badge.svg" alt="CI/CD"/>
  </a>
  <img src="https://img.shields.io/badge/Vue-3.5-42B883?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3.5"/>
  <img src="https://img.shields.io/badge/License-AGPL--3.0-lightgrey?style=flat-square" alt="License"/>

</div>

<div align="center">
  <b>QR code of Momo UI: an SVG code of any text for authenticator apps, links and pairing.</b>
</div>

<div align="center">
  🇬🇧 English · <a href="README.ru.md">🇷🇺 Русский</a> · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

## Features

- `QrCode` draws a code of any text as one SVG `<path>`, with `role="img"` and a label in English, Russian or Armenian
- Four levels of correction from `L` to `H`, a quiet zone of 4 modules by default
- `--m-qr-dark`, `--m-qr-light` and `--m-qr-size` recolour and resize the code from CSS
- `qrSvg(text)` returns the same code as a string for an email, a PDF or a download
- A Nuxt module that registers the component with the prefix of the kit

## Why

The code was part of `@momo-framework/ui` up to 0.17 and brought `uqr` to every app, also to apps that never show a QR code. As its own package it loads only where an app asks for it.

## Install

```bash
pnpm add @momo-framework/qrcode
```

The package needs `@momo-framework/ui` and Vue 3.5. In Nuxt add its module next to `@momo-framework/nuxt`:

```ts
export default defineNuxtConfig({
  modules: ['@momo-framework/nuxt', '@momo-framework/qrcode/nuxt'],
})
```

Without Nuxt:

```ts
import MomoQrCode from '@momo-framework/qrcode'
import '@momo-framework/qrcode/styles.css'

app.use(MomoQrCode)
```

## Use

```vue
<MQrCode value="otpauth://totp/Momo:anna@smile.am?secret=JBSWY3DPEHPK3PXP" label="Code for the authenticator app" />
```

- `correction` is `L`, `M` (default), `Q` or `H`, `margin` is the quiet zone in modules, 4 by default.
- `unstyled` drops the classes of the kit, `pt` passes attributes to `root`, `background` and `modules`.
- `qrSvg(text, { correction, margin, dark, light })` and `qrMatrix(text, correction, margin)` work without Vue.

Every variant is in the [Storybook](https://momo-framework.github.io/ui-qrcode/).

## Skill for AI agents

The package ships the skill `momo-qrcode` in `dist/skills/momo-qrcode`. The installer of the kit copies it into `.claude/skills` with the skill of the kit:

```bash
pnpm exec momo-ui-skills
```

The note of `QrCode` is `src/components/QrCode.md`, the build adds the API from the code. The rules are in [SKILLS-STYLE.md](https://gitlab.com/anidzen/design-assets/-/raw/main/SKILLS-STYLE.md).

## Development

```bash
pnpm install
pnpm exec playwright install chromium
pnpm lint
pnpm typecheck
pnpm test
pnpm storybook
```

`pnpm test` runs the unit tests and every story in Chromium with an accessibility check, and fails below 100% coverage.

## Status

Version 0.3.0, maintained. Works with `@momo-framework/ui` 0.21 and 0.22, the Nuxt module needs `@momo-framework/nuxt` 0.12.

## License

AGPL-3.0-or-later

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
