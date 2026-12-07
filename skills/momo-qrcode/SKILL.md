---
name: momo-qrcode
description: QR codes of Momo UI, package @momo-framework/qrcode (MQrCode, qrSvg, qrMatrix). Use when a screen shows a code to scan, such as an authenticator secret, a link to open on a phone or a device to pair, or when a server, an email or a PDF needs the same code as an SVG string, in a project where @momo-framework/qrcode is installed.
---

# @momo-framework/qrcode

A QR code of any text as one SVG `<path>`, coloured by the tokens of the kit. It brings `uqr`, so an app without codes does not load it.

## Rules

1. **Every code has a `label`** that says what scanning it does: "Code for the authenticator app". Without it the code is read as "QR code", which tells nothing.
2. **The text next to the code repeats what it holds** when a person may need it without a camera: the secret of a 2FA setup, the link.
3. **Colour and size come from CSS**: `--m-qr-dark`, `--m-qr-light`, `--m-qr-size` on the code or a parent. Keep dark modules on a light ground, a reversed code fails on many scanners.
4. **`correction`** is `M` by default. `H` only when a logo covers the middle, `L` for the longest texts.
5. **Outside Vue** use `qrSvg` for a string and `qrMatrix` for the modules. They draw the same code as the component.

## Setup

```ts
import MomoQrCode from '@momo-framework/qrcode'
import '@momo-framework/qrcode/styles.css'

app.use(MomoQrCode)
```

In Nuxt add `@momo-framework/qrcode/nuxt` to `modules` next to `@momo-framework/nuxt`.

## Components

{{components}}

## Functions

{{functions}}
