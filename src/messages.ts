import { useConfig } from '@momo-framework/ui'

const MESSAGES = {
  en: { label: 'QR code' },
  ru: { label: 'QR-код' },
  hy: { label: 'QR կոդ' },
}

export type QrMessage = keyof typeof MESSAGES.en

export function useQrText(): (key: QrMessage) => string {
  const config = useConfig()
  return (key) => {
    const language = config.i18n.locale.value.toLowerCase().split('-')[0] as string
    return (Object.hasOwn(MESSAGES, language) ? MESSAGES[language as keyof typeof MESSAGES] : MESSAGES.en)[key]
  }
}
