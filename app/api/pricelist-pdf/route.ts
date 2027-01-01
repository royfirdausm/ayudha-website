import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { getCategories, getProducts } from '@/lib/data'

export const dynamic = 'force-dynamic'

const fmtRp = (n: number) => `Rp ${new Intl.NumberFormat('id-ID').format(n)}`

export async function GET() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()])

  const groups = categories
    .map((c, idx) => ({
      code: /^\d+$/.test(c.code) ? c.code.padStart(2, '0') : String(idx + 1).padStart(2, '0'),
      name: c.name,
      items: products.filter((p) => p.category_id === c.id && p.is_active),
    }))
    .filter((g) => g.items.length > 0)

  const doc = await PDFDocument.create()
  const font = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  const boldItalic = await doc.embedFont(StandardFonts.HelveticaBoldOblique)

  const W = 595.28 // A4 width
  const H = 841.89 // A4 height
  const M = 42
  const GAP = 24
  const COL_W = (W - M * 2 - GAP) / 2
  const BOTTOM = 54

  const red = rgb(0.85, 0.12, 0.12)
  const navy = rgb(0.08, 0.11, 0.16)
  const mute = rgb(0.38, 0.43, 0.49)
  const line = rgb(0.88, 0.89, 0.91)
  const boxBg = rgb(0.96, 0.96, 0.94)

  let page = doc.addPage([W, H])
  let col = 0 // 0 = left, 1 = right
  let y = H - M

  // Header on page 1
  page.drawText('AYUDHA', { x: M, y: y - 22, size: 22, font: boldItalic, color: navy })
  const ayW = boldItalic.widthOfTextAtSize('AYUDHA', 22)
  page.drawRectangle({ x: M + ayW + 6, y: y - 26, width: 66, height: 24, color: red })
  page.drawText('EVENT', { x: M + ayW + 13, y: y - 20, size: 17, font: boldItalic, color: rgb(1, 1, 1) })
  page.drawText('CONTRACTOR', { x: M + 1, y: y - 36, size: 7.5, font: bold, color: mute })

  const titleTxt = 'Daftar Harga Sewa'
  const subTxt = 'Harga referensi dalam Rupiah (Update Otomatis)'
  page.drawText(titleTxt, {
    x: W - M - bold.widthOfTextAtSize(titleTxt, 15),
    y: y - 16,
    size: 15,
    font: bold,
    color: navy,
  })
  page.drawText(subTxt, {
    x: W - M - font.widthOfTextAtSize(subTxt, 8.5),
    y: y - 29,
    size: 8.5,
    font,
    color: mute,
  })
  page.drawRectangle({ x: M, y: y - 48, width: W - M * 2, height: 2.2, color: red })
  y -= 68

  const colTopFirst = y
  const colTopNext = H - M - 8

  const nextCol = () => {
    if (col === 0) {
      col = 1
      y = doc.getPageCount() === 1 ? colTopFirst : colTopNext
    } else {
      page = doc.addPage([W, H])
      col = 0
      y = colTopNext
    }
  }

  for (const g of groups) {
    const needed = 28 + g.items.length * 16 + 10
    if (y - needed < BOTTOM) {
      // Only break if block fits in a fresh column, otherwise let it flow
      if (needed < colTopNext - BOTTOM) nextCol()
    }

    const x = M + col * (COL_W + GAP)
    page.drawText(g.code, { x, y, size: 11, font: bold, color: red })
    page.drawText(g.name, { x: x + 18, y, size: 11, font: bold, color: navy })
    y -= 6
    page.drawRectangle({ x, y, width: COL_W, height: 1, color: navy })
    y -= 13

    for (const item of g.items) {
      if (y < BOTTOM + 16) {
        nextCol()
        const nx = M + col * (COL_W + GAP)
        page.drawText(`${g.code} ${g.name} (lanjutan)`, { x: nx, y, size: 9, font: bold, color: mute })
        y -= 14
      }
      const cx = M + col * (COL_W + GAP)
      const priceTxt = fmtRp(item.price)
      const pw = bold.widthOfTextAtSize(priceTxt, 8.8)
      const maxNameW = COL_W - pw - 10
      let label = item.name
      while (font.widthOfTextAtSize(label, 8.8) > maxNameW && label.length > 4) {
        label = label.slice(0, -2) + '…'
      }
      page.drawText(label, { x: cx, y, size: 8.8, font, color: navy })
      page.drawText(priceTxt, { x: cx + COL_W - pw, y, size: 8.8, font: bold, color: navy })
      y -= 5
      page.drawRectangle({ x: cx, y, width: COL_W, height: 0.5, color: line })
      y -= 11
    }
    y -= 10
  }

  // Catatan penyewaan box
  const notes = [
    '• Harga dapat berubah tanpa pemberitahuan sebelumnya.',
    '• Barang diantar ke lokasi strategis; akses lokasi dikonfirmasi.',
    '• Kehilangan atau kerusakan menjadi tanggung jawab pemesan.',
    '• Untuk pemesanan dalam jumlah besar, harga dapat didiskusikan.',
  ]
  if (y - 96 < BOTTOM) nextCol()
  const bx = M + col * (COL_W + GAP)
  page.drawRectangle({ x: bx, y: y - 82, width: COL_W, height: 88, color: boxBg })
  page.drawText('Catatan penyewaan', { x: bx + 12, y: y - 10, size: 10, font: bold, color: navy })
  let ny = y - 26
  for (const n of notes) {
    page.drawText(n, { x: bx + 12, y: ny, size: 8, font, color: mute })
    ny -= 13
  }

  // Page numbers & footer
  const pages = doc.getPages()
  pages.forEach((p, i) => {
    p.drawText('Ayudha Event · Daftar Harga Sewa · ayudhaevent.com', {
      x: M,
      y: 24,
      size: 8,
      font,
      color: mute,
    })
    const pgTxt = `${i + 1} / ${pages.length}`
    p.drawText(pgTxt, {
      x: W - M - font.widthOfTextAtSize(pgTxt, 8),
      y: 24,
      size: 8,
      font,
      color: mute,
    })
  })

  const bytes = await doc.save()
  return new Response(Buffer.from(bytes), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Daftar-Harga-Sewa-Ayudha-Event.pdf"',
      'Cache-Control': 'no-store',
    },
  })
}
