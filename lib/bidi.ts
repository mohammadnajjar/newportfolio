/**
 * Arabic text with Latin words in it (RTL, body, radio, Laravel 12...) breaks the bidi algorithm:
 * a Latin word at the start or end of an Arabic phrase pulls quotes and punctuation to the wrong
 * side. Wrapping each Latin run in Unicode isolates (FSI ... PDI, the plain-text form of <bdi>)
 * keeps the run left-to-right while the Arabic sentence around it stays in order.
 *
 * Use it for what is displayed on Arabic pages only, never for <title>, meta or JSON-LD
 * (search engines should see the plain text).
 */
const FSI = '⁨'
const PDI = '⁩'

// A Latin run: letters/digits plus the punctuation that belongs inside technical terms,
// with single spaces between words ("Laravel 12", "SAP S/4HANA", "direction: rtl").
const LATIN_RUN = /[A-Za-z0-9][A-Za-z0-9.+#/_\-:@&]*(?: [A-Za-z0-9][A-Za-z0-9.+#/_\-:@&]*)*/g

const HAS_ARABIC = /[؀-ۿ]/

/** Plain text: isolate each Latin run, only when the text is actually Arabic. */
export function isolateLatin(text: string): string {
  if (!text || !HAS_ARABIC.test(text)) return text
  return text.replace(LATIN_RUN, run => {
    // Keep trailing sentence punctuation outside the isolate so it follows the Arabic flow.
    const m = run.match(/^(.*?)([.:,]*)$/)
    const core = m ? m[1] : run
    const tail = m ? m[2] : ''
    return core ? `${FSI}${core}${PDI}${tail}` : run
  })
}

/** HTML: isolate Latin runs in text nodes only, skipping tags and code/pre contents. */
export function isolateLatinHtml(html: string): string {
  if (!html || !HAS_ARABIC.test(html)) return html
  let skip = 0
  return html
    .split(/(<[^>]+>)/)
    .map(part => {
      if (part.startsWith('<')) {
        if (/^<(code|pre|kbd|samp)\b/i.test(part)) skip++
        else if (/^<\/(code|pre|kbd|samp)>/i.test(part)) skip = Math.max(0, skip - 1)
        return part
      }
      return skip ? part : isolateLatin(part)
    })
    .join('')
}
