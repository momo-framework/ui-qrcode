import { mount } from '@vue/test-utils'
import { CONFIG, createConfig } from '@momo-framework/ui'
import { encode } from 'uqr'
import { describe, expect, it } from 'vitest'
import { createApp, h } from 'vue'
import MomoQrCode, { QrCode, qrMatrix, qrSvg } from '../src/index.ts'
import { useQrText } from '../src/messages.ts'

const area = (d: string) => [...d.matchAll(/h(\d+)v1/g)].reduce((sum, match) => sum + Number(match[1]), 0)

describe('QrCode', () => {
  it('draws every dark module of a real code inside a quiet zone', () => {
    const value = 'otpauth://totp/Momo:anna@smile.am?secret=JBSWY3DPEHPK3PXP'
    const wrapper = mount(QrCode, { props: { value } })
    const svg = wrapper.find('svg')
    const expected = encode(value, { ecc: 'M', border: 4 })
    expect(svg.classes()).toContain('m-qr-code')
    expect(svg.attributes('viewBox')).toBe(`0 0 ${expected.size} ${expected.size}`)
    expect(svg.attributes('role')).toBe('img')
    expect(svg.attributes('aria-label')).toBe('QR code')
    expect(area(wrapper.find('path').attributes('d')!)).toBe(expected.data.flat().filter(Boolean).length)
    expect(wrapper.find('path').attributes('d')).toContain('M4 4h7v1h-7z')
  })

  it('takes a label, a level of correction and a margin, and closes a run at the edge', async () => {
    const wrapper = mount(QrCode, { props: { value: 'MOMO', label: 'Scan to pair', correction: 'H', margin: 0 } })
    expect(wrapper.attributes('aria-label')).toBe('Scan to pair')
    expect(wrapper.attributes('data-correction')).toBe('H')
    const size = encode('MOMO', { ecc: 'H', border: 0 }).size
    expect(wrapper.attributes('viewBox')).toBe(`0 0 ${size} ${size}`)
    expect(wrapper.find('path').attributes('d')).toContain(`M${size - 7} 0h7v1h-7z`)
    await wrapper.setProps({ value: 'MOMO-2' })
    expect(wrapper.find('path').attributes('d')).not.toBe('')
  })

  it('drops its classes when unstyled and passes attributes to a part', () => {
    const wrapper = mount(QrCode, { props: { value: 'MOMO', unstyled: true, pt: { modules: { class: 'ink' } } } })
    expect(wrapper.classes()).not.toContain('m-qr-code')
    expect(wrapper.find('path').classes()).toContain('ink')
  })
})

describe('qrMatrix and qrSvg', () => {
  it('give the same code as the component, with the defaults of the standard', () => {
    const { size, path } = qrMatrix('https://smile.am')
    expect(size).toBe(encode('https://smile.am', { ecc: 'M', border: 4 }).size)
    expect(qrSvg('https://smile.am')).toBe(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="white"/><path d="${path}" fill="black"/></svg>`)
  })

  it('take colours, a level and a margin, and escape the colours', () => {
    const svg = qrSvg('MOMO', { correction: 'L', margin: 1, dark: '#0b3d91', light: '"><script>' })
    expect(svg).toContain('fill="#0b3d91"')
    expect(svg).toContain('fill="&#34;&#62;&#60;script&#62;"')
    expect(svg).toContain(`viewBox="0 0 ${encode('MOMO', { ecc: 'L', border: 1 }).size}`)
  })
})

describe('the words and the plugin of the QR code', () => {
  it('names the code in the language of the app and falls back to English', () => {
    const said: string[] = []
    for (const locale of ['ru-RU', 'hy', 'de']) {
      const config = createConfig()
      config.i18n.locale.value = locale
      const app = createApp({
        setup() {
          said.push(useQrText()('label'))
          return () => h('i')
        },
      })
      app.provide(CONFIG, config)
      app.mount(document.createElement('div'))
      app.unmount()
    }
    expect(said).toEqual(['QR-код', 'QR կոդ', 'QR code'])
  })

  it('installs the code with a prefix', () => {
    const own = createApp({ render: () => null }).use(MomoQrCode, { prefix: 'Ui' })
    const plain = createApp({ render: () => null }).use(MomoQrCode)
    expect(own.component('UiQrCode')).toBeDefined()
    expect(plain.component('MQrCode')).toBeDefined()
  })
})
