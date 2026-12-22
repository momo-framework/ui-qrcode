import { useConfig } from '@momo-framework/ui'

const MESSAGES = {
  en: { label: 'QR code', length: 'The text is too long for a QR code', margin: 'The margin of the QR code is wrong' },
  ru: { label: 'QR-код', length: 'Текст не помещается в QR-код', margin: 'Неверное поле QR-кода' },
  hy: { label: 'QR կոդ', length: 'Տեքստը չի տեղավորվում QR կոդում', margin: 'QR կոդի լուսանցքը սխալ է' },
}

export type QrMessage = keyof typeof MESSAGES.en

export function useQrText(): (key: QrMessage) => string {
  const config = useConfig()
  return (key) => {
    const language = config.i18n.locale.value.toLowerCase().split('-')[0] as string
    return (Object.hasOwn(MESSAGES, language) ? MESSAGES[language as keyof typeof MESSAGES] : MESSAGES.en)[key]
  }
}
