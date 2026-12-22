A QR code of a text as an SVG image with a name for screen readers.

- Use it for a code a person scans from the screen. A code inside an email or a PDF is `qrSvg`.
- `value` is the text: a URL, an `otpauth://` link, any string. A longer text gives more modules and a denser picture.
- `label` names what the code does. The default label says only "QR code" in the language of the kit.
- `margin` is the quiet zone in modules, 4 by default. Scanners need it: do not set it to 0 on a busy background.
- A text that does not fit (2,331 bytes at `M`) or a wrong `margin` shows a message in place of the code and emits `error` with a `QrError`; the rest of the page is drawn. `qrMatrix` and `qrSvg` throw the same `QrError`, its `problem` is `length` or `margin`.

```vue
<MStack gap="sm" align="center">
  <MQrCode :value="otpLink" :label="t('twofa.scan')" />
  <MText tone="muted">{{ secret }}</MText>
</MStack>
```
