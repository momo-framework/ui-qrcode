import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { addComponent, defineNuxtModule } from '@nuxt/kit'
import type { NuxtModule } from '@nuxt/schema'
import { qrNames } from './names.ts'

interface KitOptions {
  prefix?: string
  unstyled?: boolean
}

export interface ModuleOptions {
  styles: boolean
}

export function qrSetup(dist: string, nuxt: { options: { alias: Record<string, string>, css: string[], build: { transpile: (string | RegExp)[] } } & Record<string, unknown> }): void {
  const kit = (nuxt.options.momoUI ?? {}) as KitOptions
  const prefix = kit.prefix ?? 'M'
  const root = dirname(dist)
  const entry = join(dist, 'index.js')
  nuxt.options.alias['@momo-framework/qrcode'] ??= root
  nuxt.options.build.transpile.push('@momo-framework/qrcode', root)
  if (!kit.unstyled) {
    nuxt.options.css.push(join(dist, 'styles.css'))
  }
  for (const name of qrNames) {
    addComponent({ name: `${prefix}${name}`, export: name, filePath: entry })
  }
}

const module: NuxtModule<ModuleOptions> = defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@momo-framework/qrcode',
    configKey: 'momoQrCode',
    compatibility: { nuxt: '>=4.1.0' },
  },
  moduleDependencies: {
    '@momo-framework/nuxt': {},
  },
  setup(_options, nuxt) {
    qrSetup(dirname(fileURLToPath(import.meta.url)), nuxt as never)
  },
})

export default module
