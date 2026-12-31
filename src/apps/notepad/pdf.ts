/* A small PDF writer: one A4 page per picture, stored without loss. No library needed. */

export interface PdfPage { width: number; height: number; /** zlib-compressed RGB, three bytes a pixel */ data: Uint8Array }

const A4 = { w: 595.28, h: 841.89 };
const bytes = (s: string) => new TextEncoder().encode(s);
/** A title in any language, as a PDF hex string (UTF-16). */
const hex = (s: string) => '<FEFF' + Array.from({ length: s.length }, (_, i) => s.charCodeAt(i).toString(16).padStart(4, '0')).join('') + '>';

export function buildPdf(pages: PdfPage[], title: string): Uint8Array<ArrayBuffer> {
  const parts: Uint8Array[] = [], offsets: number[] = [];
  let length = 0;
  const push = (p: Uint8Array | string) => { const b = typeof p === 'string' ? bytes(p) : p; parts.push(b); length += b.length };
  const object = (n: number, body: string, stream?: Uint8Array) => {
    offsets[n] = length;
    push(n + ' 0 obj\n');
    if (!stream) push(body + '\n');
    else { push(body.replace('>>', ' /Length ' + stream.length + ' >>') + '\nstream\n'); push(stream); push('\nendstream\n') }
    push('endobj\n');
  };
  push('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  // 1 catalog, 2 page tree, 3 details, then three objects a page
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, '<< /Type /Pages /Count ' + pages.length + ' /Kids [' + pages.map((_, i) => 4 + i * 3 + ' 0 R').join(' ') + '] >>');
  object(3, '<< /Title ' + hex(title) + ' /Producer (2026 OS) >>');
  pages.forEach((p, i) => {
    const page = 4 + i * 3;
    object(page, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4.w} ${A4.h}] /Contents ${page + 1} 0 R /Resources << /XObject << /Im ${page + 2} 0 R >> >> >>`);
    object(page + 1, '<< >>', bytes(`q ${A4.w} 0 0 ${A4.h} 0 0 cm /Im Do Q`));
    object(page + 2, `<< /Type /XObject /Subtype /Image /Width ${p.width} /Height ${p.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode >>`, p.data);
  });
  const start = length, count = 4 + pages.length * 3;
  push('xref\n0 ' + count + '\n0000000000 65535 f \n');
  for (let n = 1; n < count; n++) push(String(offsets[n]).padStart(10, '0') + ' 00000 n \n');
  push(`trailer\n<< /Size ${count} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  const out = new Uint8Array(length);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length }
  return out;
}
