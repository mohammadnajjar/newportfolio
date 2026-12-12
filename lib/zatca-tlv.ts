/**
 * ZATCA e-invoice QR code: TLV encode / decode.
 *
 * Spec: ZATCA E-Invoicing Detailed Technical Guideline (QR code section) and the
 * Electronic Invoice Security Features Implementation Standards. Each field is
 *   [tag: 1 byte][length: 1 byte = UTF-8 byte length of value][value bytes]
 * and the concatenated bytes are Base64 encoded.
 *
 * Phase 1 (generation): tags 1-5, all UTF-8 text.
 * Phase 2 (integration): adds 6 invoice hash, 7 ECDSA signature, 8 ECDSA public key,
 * 9 ZATCA stamp signature over the key (simplified invoices). Their byte format varies
 * between implementations (Base64 text or raw bytes), so they are shown as Base64 and hex.
 *
 * Runs in the browser and in Node (TextEncoder, TextDecoder, btoa, atob). No dependencies.
 * Only erasable TypeScript syntax, so `node` can run it directly for the unit test.
 */

export interface Phase1Fields {
  sellerName: string
  vatNumber: string
  timestamp: string
  total: string
  vatAmount: string
}

export interface DecodedTag {
  tag: number
  length: number
  bytes: Uint8Array
  /** UTF-8 text when the bytes are valid UTF-8, else null. */
  text: string | null
  base64: string
  hex: string
}

export type IssueCode =
  | 'empty'
  | 'bad_base64'
  | 'truncated_header'
  | 'length_overflow'
  | 'duplicate_tag'
  | 'unknown_tag'
  | 'missing_tag'
  | 'bad_utf8'
  | 'bad_vat'
  | 'bad_timestamp'
  | 'bad_amount'
  | 'vat_exceeds_total'

export interface Issue {
  code: IssueCode
  /** Tag the issue is about, when any. */
  tag?: number
  level: 'error' | 'warning'
  detail?: string
}

export interface DecodeResult {
  tags: DecodedTag[]
  issues: Issue[]
  byteLength: number
}

export const PHASE1_TAGS = [1, 2, 3, 4, 5] as const
export const MAX_VALUE_BYTES = 255

const utf8 = new TextEncoder()

export function utf8Bytes(value: string): Uint8Array {
  return utf8.encode(value)
}

export function bytesToBase64(bytes: Uint8Array): string {
  let bin = ''
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
  return btoa(bin)
}

export function base64ToBytes(b64: string): Uint8Array {
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

export function bytesToHex(bytes: Uint8Array): string {
  let hex = ''
  for (let i = 0; i < bytes.length; i++) hex += bytes[i].toString(16).padStart(2, '0')
  return hex
}

/** Encode [tag, value] pairs into TLV bytes. Throws when a value is longer than 255 bytes. */
export function encodeTlv(fields: Array<[number, string | Uint8Array]>): Uint8Array {
  const parts: number[] = []
  for (const [tag, value] of fields) {
    const bytes = typeof value === 'string' ? utf8Bytes(value) : value
    if (bytes.length > MAX_VALUE_BYTES) {
      throw new RangeError(`Tag ${tag} is ${bytes.length} bytes; a one-byte length allows at most ${MAX_VALUE_BYTES}.`)
    }
    parts.push(tag, bytes.length)
    for (let i = 0; i < bytes.length; i++) parts.push(bytes[i])
  }
  return Uint8Array.from(parts)
}

/** Phase 1 QR payload: tags 1-5, values encoded verbatim (no date or number reformatting). */
export function encodePhase1(f: Phase1Fields): string {
  return bytesToBase64(
    encodeTlv([
      [1, f.sellerName],
      [2, f.vatNumber],
      [3, f.timestamp],
      [4, f.total],
      [5, f.vatAmount],
    ]),
  )
}

/** KSA VAT registration number: 15 digits, first and last digit 3. */
export function isValidVatNumber(vat: string): boolean {
  return /^3\d{13}3$/.test(vat)
}

/**
 * ISO 8601 date-time with seconds, optional fraction, optional zone (Z or +hh:mm).
 * Phase 1 examples use UTC with Z; many Phase 2 QR codes carry the invoice's local time with no zone.
 */
export function isValidTimestamp(ts: string): boolean {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|[+-]\d{2}:\d{2})?$/.exec(ts)
  if (!m) return false
  const [, y, mo, d, h, mi, s] = m.map(Number)
  if (mo < 1 || mo > 12 || h > 23 || mi > 59 || s > 59) return false
  const daysInMonth = new Date(Date.UTC(y, mo, 0)).getUTCDate()
  return d >= 1 && d <= daysInMonth
}

/** Plain decimal amount, up to 2 decimals, no thousands separators or currency. */
export function isValidAmount(value: string): boolean {
  return /^\d+(\.\d{1,2})?$/.test(value)
}

/** Field-level checks used by both generator and decoder. */
export function validatePhase1(f: Partial<Phase1Fields>): Issue[] {
  const issues: Issue[] = []
  if (f.vatNumber !== undefined && !isValidVatNumber(f.vatNumber)) issues.push({ code: 'bad_vat', tag: 2, level: 'error' })
  if (f.timestamp !== undefined && !isValidTimestamp(f.timestamp)) issues.push({ code: 'bad_timestamp', tag: 3, level: 'error' })
  if (f.total !== undefined && !isValidAmount(f.total)) issues.push({ code: 'bad_amount', tag: 4, level: 'error' })
  if (f.vatAmount !== undefined && !isValidAmount(f.vatAmount)) issues.push({ code: 'bad_amount', tag: 5, level: 'error' })
  if (
    f.total !== undefined && f.vatAmount !== undefined &&
    isValidAmount(f.total) && isValidAmount(f.vatAmount) &&
    Number(f.vatAmount) > Number(f.total)
  ) {
    issues.push({ code: 'vat_exceeds_total', tag: 5, level: 'warning' })
  }
  return issues
}

function decodeUtf8(bytes: Uint8Array): string | null {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes)
  } catch {
    return null
  }
}

/** Decode a Base64 QR payload into tags and a list of problems found. Never throws. */
export function decodeTlv(input: string): DecodeResult {
  const issues: Issue[] = []
  const clean = input.replace(/\s+/g, '')
  if (!clean) return { tags: [], issues: [{ code: 'empty', level: 'error' }], byteLength: 0 }

  let bytes: Uint8Array
  try {
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(clean)) throw new Error('charset')
    bytes = base64ToBytes(clean)
  } catch {
    return { tags: [], issues: [{ code: 'bad_base64', level: 'error' }], byteLength: 0 }
  }

  const tags: DecodedTag[] = []
  const seen = new Set<number>()
  let i = 0
  while (i < bytes.length) {
    if (i + 2 > bytes.length) {
      issues.push({ code: 'truncated_header', level: 'error', detail: `${bytes.length - i}` })
      break
    }
    const tag = bytes[i]
    const length = bytes[i + 1]
    const start = i + 2
    if (start + length > bytes.length) {
      issues.push({ code: 'length_overflow', tag, level: 'error', detail: `${length}/${bytes.length - start}` })
      break
    }
    const value = bytes.slice(start, start + length)
    if (seen.has(tag)) issues.push({ code: 'duplicate_tag', tag, level: 'error' })
    seen.add(tag)
    if (tag < 1 || tag > 9) issues.push({ code: 'unknown_tag', tag, level: 'warning' })
    const text = decodeUtf8(value)
    if (tag >= 1 && tag <= 5 && text === null) issues.push({ code: 'bad_utf8', tag, level: 'error' })
    tags.push({ tag, length, bytes: value, text, base64: bytesToBase64(value), hex: bytesToHex(value) })
    i = start + length
  }

  for (const t of PHASE1_TAGS) {
    if (!seen.has(t)) issues.push({ code: 'missing_tag', tag: t, level: 'error' })
  }

  const textOf = (n: number) => tags.find(t => t.tag === n)?.text ?? undefined
  issues.push(
    ...validatePhase1({
      vatNumber: textOf(2),
      timestamp: textOf(3),
      total: textOf(4),
      vatAmount: textOf(5),
    }),
  )

  return { tags, issues, byteLength: bytes.length }
}
