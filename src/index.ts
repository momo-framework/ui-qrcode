import type { App, Plugin } from 'vue'
import QrCode from './components/QrCode.vue'

declare module '@momo-framework/ui' {
  interface PartNames {
    'qr-code': 'root' | 'background' | 'modules' | 'message'
  }
}

export const components = { QrCode }

export interface MomoQrCodeOptions {
  prefix?: string
}

export const MomoQrCode: Plugin<[MomoQrCodeOptions?]> = {
  install(app: App, options: MomoQrCodeOptions = {}) {
    const prefix = options.prefix ?? 'M'
    for (const [name, component] of Object.entries(components)) {
      app.component(`${prefix}${name}`, component)
    }
  },
}

export default MomoQrCode

export { QrCode }
export { QrError, qrMatrix, qrSvg } from './path.ts'
export type { QrCorrection, QrMatrix, QrProblem } from './path.ts'
