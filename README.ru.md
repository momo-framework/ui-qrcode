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
  <b>QR-код Momo UI: SVG-код любого текста для приложений-аутентификаторов, ссылок и привязки устройств.</b>
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · 🇷🇺 Русский · <a href="README.hy.md">🇦🇲 Հայերեն</a>
</div>

---

## Возможности

- `QrCode` рисует код любого текста одним SVG `<path>`, с `role="img"` и подписью на английском, русском или армянском
- Четыре уровня коррекции от `L` до `H`, поле тишины по умолчанию 4 модуля
- `--m-qr-dark`, `--m-qr-light` и `--m-qr-size` меняют цвет и размер кода из CSS
- `qrSvg(text)` отдаёт тот же код строкой для письма, PDF или скачивания
- Модуль Nuxt регистрирует компонент с префиксом кита

## Зачем

До 0.17 код был частью `@momo-framework/ui` и тянул `uqr` в каждое приложение, даже туда, где QR-кода нет. Отдельный пакет грузится только там, где его подключили.

## Установка

```bash
pnpm add @momo-framework/qrcode
```

Пакету нужны `@momo-framework/ui` и Vue 3.5. В Nuxt его модуль ставится рядом с `@momo-framework/nuxt`:

```ts
export default defineNuxtConfig({
  modules: ['@momo-framework/nuxt', '@momo-framework/qrcode/nuxt'],
})
```

Без Nuxt:

```ts
import MomoQrCode from '@momo-framework/qrcode'
import '@momo-framework/qrcode/styles.css'

app.use(MomoQrCode)
```

## Использование

```vue
<MQrCode value="otpauth://totp/Momo:anna@smile.am?secret=JBSWY3DPEHPK3PXP" label="Code for the authenticator app" />
```

- `correction` принимает `L`, `M` (по умолчанию), `Q` или `H`, `margin` задаёт поле тишины в модулях, по умолчанию 4.
- `unstyled` убирает классы кита, `pt` передаёт атрибуты в `root`, `background` и `modules`.
- `qrSvg(text, { correction, margin, dark, light })` и `qrMatrix(text, correction, margin)` работают без Vue.

Все варианты есть в [Storybook](https://momo-framework.github.io/ui-qrcode/).

## Скилл для ИИ-агентов

Пакет поставляет скилл `momo-qrcode` в `dist/skills/momo-qrcode`. Установщик кита копирует его в `.claude/skills` вместе со скиллом кита:

```bash
pnpm exec momo-ui-skills
```

Заметка `QrCode` лежит в `src/components/QrCode.md`, сборка добавляет API из кода. Правила в [SKILLS-STYLE.md](https://gitlab.com/anidzen/design-assets/-/raw/main/SKILLS-STYLE.md).

## Разработка

```bash
pnpm install
pnpm exec playwright install chromium
pnpm lint
pnpm typecheck
pnpm test
pnpm storybook
```

`pnpm test` запускает unit-тесты и каждую историю в Chromium с проверкой доступности и падает, если покрытие ниже 100%.

## Статус

Версия 0.3.0, поддерживается. Работает с `@momo-framework/ui` 0.21 и 0.22, модулю Nuxt нужен `@momo-framework/nuxt` 0.12.

## Лицензия

AGPL-3.0-or-later

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
