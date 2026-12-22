import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import { useLocale } from '@momo-framework/ui'
import { QrCode, qrSvg } from '../src/index.ts'
import { docs, kit, note } from './kit.ts'

const totp = 'otpauth://totp/Momo%20Desk:anna@smile.am?secret=JBSWY3DPEHPK3PXP&issuer=Momo%20Desk'

const meta: Meta<typeof QrCode> = {
  title: 'QR code/QrCode',
  component: QrCode,
  args: { value: totp, correction: 'M', margin: 4 },
  argTypes: { correction: { control: 'inline-radio', options: ['L', 'M', 'Q', 'H'] }, margin: { control: { type: 'range', min: 0, max: 8 } } },
  parameters: docs(`
A QR code of any text as one SVG path: a key for an authenticator app, a link to a form, a code to pair a device. Phones read it from the screen.

- \`uqr\` encodes the text, the package draws one \`<path>\` per code, so a long link does not create thousands of nodes.
- Dark modules on white in both schemes: many scanners do not read an inverted code.
- \`margin\` is the quiet zone in modules, 4 is what the standard asks for.
- \`correction\` from \`L\` to \`H\` trades size for tolerance to glare and scratches.
- \`qrSvg(text)\` returns the same code as a string for an email, a PDF or a download.
`),
}

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Pairing: Story = {
  parameters: note('Next to the key for people who type it by hand.'),
  render: () => ({
    components: kit,
    setup: () => ({ totp }),
    template: `
      <div class="sb-row" style="align-items: center; gap: 2rem">
        <QrCode :value="totp" label="Code for the authenticator app" />
        <div class="sb-stack-sm" style="max-width: 18rem">
          <strong>Scan with the authenticator</strong>
          <span style="color: var(--m-text-muted)">Or type the key</span>
          <Kbd :keys="['JBSW', 'Y3DP', 'EHPK', '3PXP']" />
        </div>
      </div>`,
  }),
}

export const Levels: Story = {
  parameters: note('The same link at each level of correction: `H` restores up to 30% of a damaged code and needs the most modules.'),
  render: () => ({
    components: kit,
    template: `
      <div class="sb-row" style="align-items: end; gap: 1.5rem">
        <div v-for="level in ['L', 'M', 'Q', 'H']" :key="level" class="sb-stack-sm" style="justify-items: center">
          <QrCode value="https://smile.am/visit/2026-11-06" :correction="level" style="--m-qr-size: 8rem" />
          <span class="sb-caption">{{ level }}</span>
        </div>
      </div>`,
  }),
}

export const Margins: Story = {
  parameters: note('`margin` from 0 to 8 modules. Below 4 some scanners fail on a busy background.'),
  render: () => ({
    components: kit,
    template: `
      <div class="sb-row" style="align-items: end; gap: 1.5rem; padding: 1rem; background: var(--m-surface-sunken)">
        <div v-for="margin in [0, 2, 4, 8]" :key="margin" class="sb-stack-sm" style="justify-items: center">
          <QrCode value="https://smile.am" :margin="margin" style="--m-qr-size: 7rem" />
          <span class="sb-caption">margin {{ margin }}</span>
        </div>
      </div>`,
  }),
}

export const Sizes: Story = {
  parameters: note('`--m-qr-size` sets the width, the code never grows past its container.'),
  render: () => ({
    components: kit,
    template: `
      <div class="sb-row" style="align-items: end; gap: 1.5rem">
        <div v-for="size in ['5rem', '8rem', '12rem']" :key="size" class="sb-stack-sm" style="justify-items: center">
          <QrCode value="https://smile.am/book" :style="{ '--m-qr-size': size }" />
          <span class="sb-caption">{{ size }}</span>
        </div>
      </div>`,
  }),
}

export const Colours: Story = {
  parameters: note('`--m-qr-dark` and `--m-qr-light` recolour the modules and the quiet zone. Keep the modules darker than the background.'),
  render: () => ({
    components: kit,
    template: `
      <div class="sb-row" style="gap: 1.5rem">
        <QrCode value="https://smile.am" label="Blue code" style="--m-qr-size: 8rem; --m-qr-dark: #0b3d91; --m-qr-light: #eef4ff" />
        <QrCode value="https://smile.am" label="Green code" style="--m-qr-size: 8rem; --m-qr-dark: #14532d; --m-qr-light: #f0fdf4" />
        <QrCode value="https://smile.am" label="Brand code" style="--m-qr-size: 8rem; --m-qr-dark: var(--m-primary-solid); --m-qr-light: var(--m-surface-base)" />
      </div>`,
  }),
}

export const Contents: Story = {
  parameters: note('Any text: a link, Wi-Fi credentials, a contact card, a phone number. Longer text means more modules.'),
  render: () => ({
    components: kit,
    setup: () => ({
      codes: [
        { label: 'Link', value: 'https://smile.am/clinic/yerevan' },
        { label: 'Wi-Fi', value: 'WIFI:T:WPA;S:Smile Guest;P:visit2026;;' },
        { label: 'Contact', value: 'BEGIN:VCARD\nVERSION:3.0\nFN:Anna Hakobyan\nTEL:+37491204118\nEND:VCARD' },
        { label: 'Phone', value: 'tel:+37491204118' },
      ],
    }),
    template: `
      <div class="sb-grid" style="grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr))">
        <div v-for="code in codes" :key="code.label" class="sb-card sb-stack-sm" style="justify-items: center">
          <QrCode :value="code.value" :label="code.label" style="--m-qr-size: 8rem" />
          <span class="sb-caption">{{ code.label }}</span>
        </div>
      </div>`,
  }),
}

export const Live: Story = {
  parameters: note('The code follows the text as it is typed.'),
  render: () => ({
    components: kit,
    data: () => ({ link: 'https://smile.am/book' }),
    template: `
      <div class="sb-row" style="align-items: start; gap: 2rem">
        <Field label="Link" style="min-width: 16rem"><Input v-model="link" /></Field>
        <QrCode :value="link || ' '" label="Code of the link" style="--m-qr-size: 9rem" />
      </div>`,
  }),
}

export const Download: Story = {
  parameters: note('`qrSvg` gives the code as a string, here as a file to download.'),
  render: () => ({
    components: kit,
    setup: () => ({ href: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSvg('https://smile.am/book', { dark: '#0b3d91' }))}` }),
    template: `
      <div class="sb-row" style="gap: 1.5rem">
        <QrCode value="https://smile.am/book" label="Booking link" style="--m-qr-size: 8rem; --m-qr-dark: #0b3d91" />
        <Button :as="'a'" :href="href" download="smile-booking.svg" variant="outline">Download SVG</Button>
      </div>`,
  }),
}

export const Unstyled: Story = {
  args: { unstyled: true, pt: { root: { width: 160, height: 160 }, background: { fill: 'white' }, modules: { fill: 'black' } } },
  parameters: note('With `unstyled` the kit adds no class: size and colours come through `pt`.'),
}

export const Changing: Story = {
  parameters: note('The value, the correction and the language change at runtime. A text that no code can hold leaves words in place of the picture and sends `error`.'),
  render: () => ({
    components: kit,
    setup: () => ({ locale: useLocale() }),
    data: () => ({ value: 'https://smile.am/book', correction: 'L', problem: '' }),
    computed: {
      long(this: { value: string }) {
        return this.value.length > 100
      },
    },
    methods: {
      grow(this: { value: string, problem: string }) {
        this.problem = ''
        this.value = this.value.length > 100 ? 'https://smile.am/book' : 'smile '.repeat(600)
      },
    },
    template: `
      <div class="sb-row" style="align-items: start; gap: 2rem">
        <div class="sb-stack-sm" style="min-width: 16rem">
          <Field label="Link"><Input v-model="value" /></Field>
          <SegmentedControl v-model="correction" :options="['L', 'M', 'Q', 'H'].map(value => ({ value, label: value }))" label="Correction" />
          <div class="sb-row">
            <Button variant="outline" @click="locale.set(locale.code.value === 'en' ? 'ru' : 'en')">Switch the language</Button>
            <Button variant="outline" @click="grow">{{ long ? 'Shorten the text' : 'Write 3,600 characters' }}</Button>
          </div>
          <span class="sb-code">{{ problem ? 'error: ' + problem : 'no error' }}</span>
        </div>
        <QrCode :value="value" :correction="correction" style="--m-qr-size: 9rem" @error="problem = $event.problem" />
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const path = () => canvasElement.querySelector('[data-scope="qr-code"][data-part="modules"]')?.getAttribute('d')
    const first = path()
    await userEvent.type(canvas.getByRole('textbox', { name: 'Link' }), '/2026')
    const longer = path()
    await expect(longer).not.toBe(first)
    await userEvent.click(canvas.getByRole('radio', { name: 'H' }))
    await expect(path()).not.toBe(longer)
    await userEvent.click(canvas.getByRole('button', { name: 'Write 3,600 characters' }))
    await expect(canvas.getByRole('img', { name: 'QR code. The text is too long for a QR code' })).toBeVisible()
    await expect(canvas.getByText('error: length')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Shorten the text' }))
    await expect(canvas.getByRole('img', { name: 'QR code' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Switch the language' }))
    await expect(await canvas.findByRole('img', { name: 'QR-код' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Switch the language' }))
    await waitFor(() => expect(canvas.getByRole('img', { name: 'QR code' })).toBeVisible())
  },
}
