#!/usr/bin/env node
/**
 * Unit test for lib/zatca-tlv.ts (run: npm run test:zatca).
 *
 * Reference vectors
 * 1. SallaApp/ZATCA README (salla/zatca on Packagist), "Generate Base64 (phase one)":
 *    https://github.com/SallaApp/ZATCA  Salla / 1234567891 / 2021-07-12T14:25:09Z / 100.00 / 15.00
 *    -> AQVTYWxsYQIKMTIzNDU2Nzg5MQMUMjAyMS0wNy0xMlQxNDoyNTowOVoEBjEwMC4wMAUFMTUuMDA=
 *    (10-digit tax number in their sample: the encoder itself does not validate, the UI does.)
 * 2. "Bobs Records" sample from the ZATCA QR guideline, as reused by Haraj-backend/zatca-sdk-go:
 *    https://github.com/Haraj-backend/zatca-sdk-go  Bobs Records / 310122393500003 /
 *    2022-04-25T15:30:00Z / 1000.00 / 150.00. No Base64 is published there, so the expected
 *    bytes are built by hand from the spec (tag, UTF-8 byte length, value) and checked byte for byte.
 * Spec: ZATCA E-Invoicing Detailed Technical Guideline, QR code section (zatca.gov.sa, geo-blocked
 * from outside KSA, so not fetched in CI).
 */
import assert from 'node:assert/strict'
import { encodePhase1, encodeTlv, decodeTlv, isValidVatNumber, isValidTimestamp, bytesToBase64, bytesToHex } from '../lib/zatca-tlv.ts'

let passed = 0
const test = (name, fn) => {
  try {
    fn()
    passed++
    console.log(`ok   ${name}`)
  } catch (err) {
    console.error(`FAIL ${name}\n     ${err.message}`)
    process.exitCode = 1
  }
}

const field = (tag, value) => {
  const bytes = Buffer.from(value, 'utf8')
  return [tag, bytes.length, ...bytes]
}

test('Salla README published vector matches byte for byte', () => {
  const b64 = encodePhase1({ sellerName: 'Salla', vatNumber: '1234567891', timestamp: '2021-07-12T14:25:09Z', total: '100.00', vatAmount: '15.00' })
  assert.equal(b64, 'AQVTYWxsYQIKMTIzNDU2Nzg5MQMUMjAyMS0wNy0xMlQxNDoyNTowOVoEBjEwMC4wMAUFMTUuMDA=')
})

const bobs = { sellerName: 'Bobs Records', vatNumber: '310122393500003', timestamp: '2022-04-25T15:30:00Z', total: '1000.00', vatAmount: '150.00' }
const BOBS_B64 = 'AQxCb2JzIFJlY29yZHMCDzMxMDEyMjM5MzUwMDAwMwMUMjAyMi0wNC0yNVQxNTozMDowMFoEBzEwMDAuMDAFBjE1MC4wMA=='

test('Bobs Records encodes to the hand-built TLV bytes', () => {
  const expected = Uint8Array.from([
    ...field(1, 'Bobs Records'), // 01 0c
    ...field(2, '310122393500003'), // 02 0f
    ...field(3, '2022-04-25T15:30:00Z'), // 03 14
    ...field(4, '1000.00'), // 04 07
    ...field(5, '150.00'), // 05 06
  ])
  assert.equal(bytesToHex(expected).slice(0, 4), '010c')
  assert.equal(encodePhase1(bobs), bytesToBase64(expected))
  assert.equal(encodePhase1(bobs), BOBS_B64)
})

test('Bobs Records round-trips through the decoder with no issues', () => {
  const r = decodeTlv(BOBS_B64)
  assert.deepEqual(r.issues, [])
  assert.deepEqual(r.tags.map(t => [t.tag, t.length, t.text]), [
    [1, 12, 'Bobs Records'],
    [2, 15, '310122393500003'],
    [3, 20, '2022-04-25T15:30:00Z'],
    [4, 7, '1000.00'],
    [5, 6, '150.00'],
  ])
})

test('Arabic seller name: length byte is UTF-8 bytes, not characters', () => {
  const name = 'شركة التسجيلات'
  const b64 = encodePhase1({ ...bobs, sellerName: name })
  const r = decodeTlv(b64)
  assert.equal(r.tags[0].text, name)
  assert.equal(r.tags[0].length, Buffer.byteLength(name, 'utf8'))
  assert.notEqual(r.tags[0].length, name.length)
  assert.deepEqual(r.issues, [])
})

test('VAT number rule: 15 digits, starts and ends with 3', () => {
  assert.ok(isValidVatNumber('310122393500003'))
  assert.ok(!isValidVatNumber('310122393500004'))
  assert.ok(!isValidVatNumber('210122393500003'))
  assert.ok(!isValidVatNumber('31012239350003'))
  assert.ok(!isValidVatNumber('1234567891'))
})

test('Timestamp rule', () => {
  assert.ok(isValidTimestamp('2022-04-25T15:30:00Z'))
  assert.ok(isValidTimestamp('2022-04-25T15:30:00'))
  assert.ok(isValidTimestamp('2022-04-25T15:30:00+03:00'))
  assert.ok(!isValidTimestamp('2022-04-25 15:30:00'))
  assert.ok(!isValidTimestamp('2022-02-30T10:00:00Z'))
})

test('Decoder flags bad VAT on the Salla vector', () => {
  const r = decodeTlv('AQVTYWxsYQIKMTIzNDU2Nzg5MQMUMjAyMS0wNy0xMlQxNDoyNTowOVoEBjEwMC4wMAUFMTUuMDA=')
  assert.deepEqual(r.issues.map(i => [i.code, i.tag]), [['bad_vat', 2]])
})

test('Decoder: bad base64, length overflow, missing tags, duplicates', () => {
  assert.equal(decodeTlv('not base64!!').issues[0].code, 'bad_base64')
  assert.equal(decodeTlv('   ').issues[0].code, 'empty')
  // tag 1 claims 10 bytes but only 3 follow
  const overflow = bytesToBase64(Uint8Array.from([1, 10, 65, 66, 67]))
  assert.ok(decodeTlv(overflow).issues.some(i => i.code === 'length_overflow' && i.tag === 1))
  const onlyOne = bytesToBase64(encodeTlv([[1, 'A']]))
  assert.deepEqual(decodeTlv(onlyOne).issues.filter(i => i.code === 'missing_tag').map(i => i.tag), [2, 3, 4, 5])
  const dup = bytesToBase64(encodeTlv([[1, 'A'], [1, 'B']]))
  assert.ok(decodeTlv(dup).issues.some(i => i.code === 'duplicate_tag'))
  // whitespace and line breaks in pasted input are ignored
  assert.deepEqual(decodeTlv(BOBS_B64.slice(0, 20) + '\n ' + BOBS_B64.slice(20)).issues, [])
})

test('Phase 2 tags 6-9 decode as raw bytes', () => {
  const sig = Uint8Array.from([0x30, 0x45, 0x02, 0x21, 0x00, 0xff])
  const base = encodeTlv([[1, 'Bobs Records'], [2, '310122393500003'], [3, '2022-04-25T15:30:00Z'], [4, '1000.00'], [5, '150.00'], [6, 'aGFzaA=='], [7, sig]])
  const r = decodeTlv(bytesToBase64(base))
  assert.deepEqual(r.issues, [])
  assert.equal(r.tags[6].hex, '3045022100ff')
  assert.equal(r.tags[6].text, null)
})

test('Encoder rejects values over 255 bytes', () => {
  assert.throws(() => encodeTlv([[1, 'x'.repeat(256)]]), RangeError)
})

console.log(`\n${passed} passed${process.exitCode ? ', some failed' : ''}`)
