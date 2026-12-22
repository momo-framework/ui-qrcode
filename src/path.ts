import { encode } from 'uqr'

export type QrCorrection = 'L' | 'M' | 'Q' | 'H'

export interface QrMatrix {
  size: number
  path: string
}

export type QrProblem = 'margin' | 'length'

const LARGEST_MARGIN = 64

export class QrError extends RangeError {
  readonly problem: QrProblem

  constructor(problem: QrProblem, message: string, options?: ErrorOptions) {
    super(message, options)
    this.name = 'QrError'
    this.problem = problem
  }
}

function encoded(value: string, correction: QrCorrection, margin: number) {
  if (!Number.isInteger(margin) || margin < 0 || margin > LARGEST_MARGIN) {
    throw new QrError('margin', `The margin of a QR code is a whole number of modules from 0 to ${LARGEST_MARGIN}, got ${margin}`)
  }
  try {
    return encode(value, { ecc: correction, border: margin })
  }
  catch (cause) {
    throw new QrError('length', `The text does not fit a QR code with correction ${correction}`, { cause })
  }
}

export function qrMatrix(value: string, correction: QrCorrection = 'M', margin = 4): QrMatrix {
  const { size, data } = encoded(value, correction, margin)
  const path = data.flatMap((row, y) => runsOf(row).map(([x, length]) => `M${x} ${y}h${length}v1h-${length}z`)).join('')
  return { size, path }
}

function runsOf(row: boolean[]): [number, number][] {
  const runs: [number, number][] = []
  let start = -1
  row.forEach((dark, x) => {
    if (dark && start < 0) {
      start = x
    }
    if (!dark && start >= 0) {
      runs.push([start, x - start])
      start = -1
    }
  })
  if (start >= 0) {
    runs.push([start, row.length - start])
  }
  return runs
}

const attribute = (value: string) => value.replace(/[&"<>]/g, char => `&#${char.charCodeAt(0)};`)

export function qrSvg(value: string, options: { correction?: QrCorrection, margin?: number, dark?: string, light?: string } = {}): string {
  const { size, path } = qrMatrix(value, options.correction, options.margin)
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="${size}" height="${size}" fill="${attribute(options.light ?? 'white')}"/><path d="${path}" fill="${attribute(options.dark ?? 'black')}"/></svg>`
}
