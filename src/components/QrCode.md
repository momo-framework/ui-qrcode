A QR code of a text as an SVG image with a name for screen readers.

- Use it for a code a person scans from the screen. A code inside an email or a PDF is `qrSvg`.
- `value` is the text: a URL, an `otpauth://` link, any string. A longer text gives more modules and a denser picture.
- `label` names what the code does. The default label says only "QR code" in the language of the kit.
- `margin` is the quiet zone in modules, 4 by default. Scanners need it: do not set it to 0 on a busy background.

```vue
<MStack gap="sm" align="center">
  <MQrCode :value="otpLink" :label="t('twofa.scan')" />
  <MText tone="muted">{{ secret }}</MText>
</MStack>
```
