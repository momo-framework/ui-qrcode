import { mount } from '@vue/test-utils'
import { CONFIG, createConfig } from '@momo-framework/ui'
import jsQR from 'jsqr'
import { encode } from 'uqr'
import { describe, expect, it } from 'vitest'
import { createApp, h } from 'vue'
import MomoQrCode, { QrCode, QrError, qrMatrix, qrSvg } from '../src/index.ts'
import type { QrCorrection } from '../src/index.ts'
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

  it('says that a text does not fit and draws the code again once it does', async () => {
    const wrapper = mount(QrCode, { props: { value: 'ж'.repeat(700), correction: 'H', label: 'Scan to pair' } })
    expect(wrapper.find('path').exists()).toBe(false)
    expect(wrapper.attributes('aria-label')).toBe('Scan to pair. The text is too long for a QR code')
    expect(wrapper.text()).toBe('The text is too long for a QR code')
    expect((wrapper.emitted('error')?.[0]?.[0] as QrError).problem).toBe('length')
    await wrapper.setProps({ correction: 'L' })
    expect(wrapper.find('path').exists()).toBe(true)
    await wrapper.setProps({ margin: -1, label: undefined })
    expect(wrapper.attributes('aria-label')).toBe('QR code. The margin of the QR code is wrong')
    expect(wrapper.emitted('error')).toHaveLength(2)
  })

  it('drops its classes when unstyled and passes attributes to a part', () => {
    const wrapper = mount(QrCode, { props: { value: 'MOMO', unstyled: true, pt: { modules: { class: 'ink' } } } })
    expect(wrapper.classes()).not.toContain('m-qr-code')
    expect(wrapper.find('path').classes()).toContain('ink')
  })
})

function pixels(value: string, options: { correction?: QrCorrection, margin?: number }, scale: number) {
  const { size, path } = qrMatrix(value, options.correction, options.margin)
  const side = size * scale
  const data = new Uint8ClampedArray(side * side * 4).fill(255)
  for (const [, x, y, length] of path.matchAll(/M(\d+) (\d+)h(\d+)v1/g)) {
    for (let row = Number(y) * scale; row < (Number(y) + 1) * scale; row++) {
      for (let column = Number(x) * scale; column < (Number(x) + Number(length)) * scale; column++) {
        data.fill(0, (row * side + column) * 4, (row * side + column) * 4 + 3)
      }
    }
  }
  return { data, side }
}

describe('a scanner of another author', () => {
  it.each([
    'https://smile.am/visit/2026-11-06',
    'Приём у врача в 10:30',
    'Այց բժշկի մոտ, 10:30',
    'otpauth://totp/Momo:anna@smile.am?secret=JBSWY3DPEHPK3PXP',
    `https://smile.am/?q=${'long'.repeat(60)}`,
  ])('reads %j back at every size and level', (value) => {
    for (const scale of [2, 3, 8]) {
      for (const correction of ['L', 'M', 'Q', 'H'] as const) {
        const { data, side } = pixels(value, { correction }, scale)
        expect(new TextDecoder().decode(new Uint8Array(jsQR(data, side, side)!.binaryData))).toBe(value)
      }
    }
  })
})

describe('qrMatrix and qrSvg', () => {
  it.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, 65])('refuse the margin %d before they draw', (margin) => {
    expect(() => qrMatrix('MOMO', 'M', margin)).toThrow('a whole number of modules from 0 to 64')
    expect(() => qrSvg('MOMO', { margin })).toThrow(QrError)
  })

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
