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
  <b>Momo UI-ի QR կոդ՝ ցանկացած տեքստի SVG կոդ նույնականացման հավելվածների, հղումների և սարքերի կապման համար։</b>
</div>

<div align="center">
  <a href="README.md">🇬🇧 English</a> · <a href="README.ru.md">🇷🇺 Русский</a> · 🇦🇲 Հայերեն
</div>

---

## Հնարավորություններ

- `QrCode`-ը ցանկացած տեքստի կոդը գծում է մեկ SVG `<path>`-ով, `role="img"`-ով և անգլերեն, ռուսերեն կամ հայերեն պիտակով
- Ուղղման չորս մակարդակ՝ `L`-ից `H`, լռության գոտին լռելյայն 4 մոդուլ է
- `--m-qr-dark`, `--m-qr-light` և `--m-qr-size` փոխում են կոդի գույնը և չափը CSS-ից
- `qrSvg(text)`-ը նույն կոդը վերադարձնում է տողով՝ նամակի, PDF-ի կամ ներբեռնման համար
- Nuxt մոդուլը գրանցում է կոմպոնենտը կիտի նախածանցով

## Ինչու

Մինչև 0.17 կոդը `@momo-framework/ui`-ի մաս էր և `uqr`-ը բերում էր յուրաքանչյուր հավելված, նաև այնտեղ, որտեղ QR կոդ չկա։ Առանձին փաթեթը բեռնվում է միայն այնտեղ, որտեղ այն միացրել են։

## Տեղադրում

```bash
pnpm add @momo-framework/qrcode
```

Փաթեթին պետք են `@momo-framework/ui` և Vue 3.5։ Nuxt-ում դրա մոդուլը դրվում է `@momo-framework/nuxt`-ի կողքին՝

```ts
export default defineNuxtConfig({
  modules: ['@momo-framework/nuxt', '@momo-framework/qrcode/nuxt'],
})
```

Առանց Nuxt-ի՝

```ts
import MomoQrCode from '@momo-framework/qrcode'
import '@momo-framework/qrcode/styles.css'

app.use(MomoQrCode)
```

## Օգտագործում

```vue
<MQrCode value="otpauth://totp/Momo:anna@smile.am?secret=JBSWY3DPEHPK3PXP" label="Code for the authenticator app" />
```

- `correction`-ը `L`, `M` (լռելյայն), `Q` կամ `H` է, `margin`-ը լռության գոտին է մոդուլներով, լռելյայն 4։
- `unstyled`-ը հանում է կիտի դասերը, `pt`-ն ատրիբուտներ է փոխանցում `root`, `background` և `modules` մասերին։
- `qrSvg(text, { correction, margin, dark, light })` և `qrMatrix(text, correction, margin)` աշխատում են առանց Vue-ի։

Բոլոր տարբերակները [Storybook](https://momo-framework.github.io/ui-qrcode/)-ում են։

## Սքիլ ԱԲ գործակալների համար

Փաթեթում կա `momo-qrcode` սքիլը `dist/skills/momo-qrcode`-ում։ Կիտի տեղադրիչը այն պատճենում է `.claude/skills` կիտի սքիլի հետ միասին՝

```bash
pnpm exec momo-ui-skills
```

`QrCode`-ի նշումը `src/components/QrCode.md`-ն է, build-ը կոդից ավելացնում է API-ն։ Կանոնները [SKILLS-STYLE.md](https://gitlab.com/anidzen/design-assets/-/raw/main/SKILLS-STYLE.md)-ում են։

## Մշակում

```bash
pnpm install
pnpm exec playwright install chromium
pnpm lint
pnpm typecheck
pnpm test
pnpm storybook
```

`pnpm test`-ը գործարկում է unit թեստերը և յուրաքանչյուր պատմություն Chromium-ում՝ մատչելիության ստուգմամբ, և ձախողվում է 100%-ից ցածր ծածկույթի դեպքում։

## Կարգավիճակ

Տարբերակ 0.3.0, սպասարկվում է։ Աշխատում է `@momo-framework/ui` 0.21-ի և 0.22-ի հետ, Nuxt մոդուլին պետք է `@momo-framework/nuxt` 0.12։

## Լիցենզիա

AGPL-3.0-or-later

---

<div align="center">
  <sub>© 2024 - 2026 Anidzen Labs. Innovation through simplicity.</sub><br/>
  <sub>Built by <a href="https://anidzen.com">anidzen.com</a> and <a href="https://vahe-sargsyan.com/">w33bvGL</a></sub>
</div>
