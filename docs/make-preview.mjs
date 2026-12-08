// Generates docs/preview.svg: a stylized mockup of the Claude app wearing the Claudecord theme (dark | light).
import { writeFileSync } from 'node:fs'

const W = 1600
const H = 900

const DARK = {
  side: '#2b2d31', main: '#313338', card: '#2b2d31', code: '#1e1f22', input: '#383a40',
  select: '#404249', line: '#3f4147', text: '#f2f3f5', soft: '#b5bac1', faint: '#80848e',
}
const LIGHT = {
  side: '#f2f3f5', main: '#ffffff', card: '#f2f3f5', code: '#f2f3f5', input: '#ebedef',
  select: '#d7d9dc', line: '#e1e2e4', text: '#060607', soft: '#4e5058', faint: '#9a9ca3',
}
const BUBBLE = { dark: ['#3c4270', '#f2f3f5'], light: ['#e3e6ff', '#060607'] }
const ROLE = { blurple: '#5865f2', green: '#23a55a', red: '#f23f43', yellow: '#f0b232', pink: '#eb459e', sky: '#00a8fc' }

const bar = (x, y, w, h, fill, o = 1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" opacity="${o}"/>`
const box = (x, y, w, h, r, fill, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`

// A tool call's row: gray card, blurple bar down its left edge, its words and a chevron.
function toolRow(s, c, x, y, w) {
  s.push(box(x, y, w + 64, 34, 5, c.card))
  s.push(`<path d="M${x + 5} ${y}V${y + 34}A5 5 0 0 1 ${x} ${y + 29}V${y + 5}A5 5 0 0 1 ${x + 5} ${y}Z" fill="${ROLE.blurple}"/>`)
  s.push(bar(x + 20, y + 12, w, 10, c.text, 0.9))
  s.push(`<path d="M${x + w + 34} ${y + 12}l5 5-5 5" stroke="${c.soft}" stroke-width="2" fill="none" stroke-linecap="round"/>`)
}

function scene(c, mode) {
  const [ubg, utext] = BUBBLE[mode]
  const s = []
  s.push(`<rect width="${W}" height="${H}" fill="${c.main}"/>`)

  // Sidebar
  s.push(box(0, 0, 280, H, 0, c.side))
  ;[24, 60, 100, 132].forEach(x => s.push(box(x, 18, 16, 16, 4, c.faint, 'opacity="0.8"')))
  const nav = [70, 92, 64, 80, 74, 66, 40]
  nav.forEach((w, i) => {
    const y = 66 + i * 38
    s.push(box(24, y, 16, 16, 4, c.soft, 'opacity="0.7"'))
    s.push(bar(54, y + 3, w, 10, c.soft))
  })
  s.push(bar(54, 66 + 2 * 38 + 3 + 0, 0, 0, c.soft))
  s.push(box(130, 66 + 2 * 38 + 1, 30, 14, 4, c.select))

  // Pinned
  s.push(bar(24, 352, 60, 8, c.faint))
  ;[60, 150, 110, 170, 140].forEach((w, i) => {
    const y = 378 + i * 36
    s.push(bar(24, y + 3, 14, 10, ROLE.blurple, 0.9))
    s.push(bar(50, y + 3, w, 10, c.soft))
    if (i === 1 || i === 2) s.push(`<circle cx="252" cy="${y + 8}" r="4" fill="${ROLE.blurple}"/>`)
  })

  // Current session (selected)
  s.push(bar(24, 576, 70, 8, c.faint))
  s.push(box(10, 596, 256, 34, 8, c.select))
  s.push(bar(24, 608, 170, 10, c.text))

  // Older sessions
  s.push(bar(24, 650, 50, 8, c.faint))
  ;[180, 150, 130, 170, 120].forEach((w, i) => s.push(bar(24, 676 + i * 32, w, 10, c.soft, 0.75)))

  // Account
  s.push(`<rect x="0" y="${H - 1}" width="280" height="1" fill="${c.line}"/>`)
  s.push(`<circle cx="36" cy="${H - 26}" r="12" fill="${ROLE.pink}"/>`)
  s.push(bar(58, H - 31, 70, 10, c.text))

  // Title bar
  s.push(`<rect x="280" y="52" width="${W - 280}" height="1" fill="${c.line}"/>`)
  s.push(bar(300, 21, 200, 10, c.text))
  s.push(bar(512, 23, 16, 6, c.faint))
  ;[1380, 1412, 1444].forEach(x => s.push(box(x, 18, 16, 16, 4, c.faint, 'opacity="0.8"')))
  s.push(bar(1490, 25, 14, 2, c.faint))
  s.push(box(1530, 19, 13, 13, 2, 'none', `stroke="${c.faint}" stroke-width="2"`))
  s.push(`<path d="M1568 19l13 13M1581 19l-13 13" stroke="${c.faint}" stroke-width="2" stroke-linecap="round"/>`)

  // Conversation column: 560 .. 1320
  // Tool chip (file edited)
  toolRow(s, c, 560, 80, 240)

  // User message: subtle card, right side
  s.push(box(820, 146, 500, 100, 12, ubg, `stroke="${ROLE.blurple}" stroke-width="2"`))
  s.push(bar(844, 168, 450, 11, utext))
  s.push(bar(844, 192, 430, 11, utext))
  s.push(bar(844, 216, 180, 11, utext))

  // Tool row
  toolRow(s, c, 560, 266, 200)

  // Assistant reply: flat text
  // Discord-style heading, then flat text
  s.push(bar(560, 310, 240, 16, c.text))
  s.push(bar(560, 344, 720, 11, c.soft))
  s.push(bar(560, 368, 520, 11, c.soft))

  // Code block
  s.push(box(560, 400, 760, 178, 10, c.code))
  const code = [
    [[ROLE.blurple, 70], [ROLE.sky, 120], [c.soft, 60]],
    [[ROLE.pink, 60], [ROLE.yellow, 110], [ROLE.green, 170], [ROLE.sky, 120]],
    [[ROLE.sky, 90], [ROLE.red, 70], [c.soft, 130], [ROLE.yellow, 90]],
    [[ROLE.blurple, 50], [ROLE.green, 220], [c.soft, 110]],
    [[c.faint, 30]],
  ]
  code.forEach((line, i) => {
    let x = 588 + (i > 0 && i < 4 ? 28 : 0)
    line.forEach(([col, w]) => {
      s.push(bar(x, 426 + i * 28, w, 11, col))
      x += w + 14
    })
  })

  // Two more tool calls, as the theme draws them
  toolRow(s, c, 560, 604, 280)
  toolRow(s, c, 560, 652, 220)

  // Typing indicator: three dots, then "Claude is typing…"
  ;[[566, 0.55], [578, 1], [590, 0.55]].forEach(([x, o]) => s.push(`<circle cx="${x}" cy="${750 - (o === 1 ? 3 : 0)}" r="4" fill="#949ba4" opacity="${o}"/>`))
  s.push(bar(606, 745, 52, 11, c.text))
  s.push(bar(666, 746, 96, 9, c.faint))

  // Prompt box
  s.push(box(540, 770, 800, 76, 16, c.input, `stroke="${c.line}" stroke-width="1.5"`))
  s.push(`<path d="M566 808h14M573 801v14" stroke="${c.soft}" stroke-width="2.5" stroke-linecap="round"/>`)
  s.push(bar(600, 792, 520, 11, c.soft, 0.8))
  s.push(bar(600, 814, 300, 11, c.soft, 0.8))
  // Claude's own controls: Enter, dictation (active), voice
  s.push(`<path d="M1222 798v10h-14M1213 803l-5 5 5 5" stroke="${c.soft}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`)
  s.push(`<circle cx="1260" cy="808" r="16" fill="${ROLE.blurple}" opacity="0.25"/>`)
  s.push(box(1256, 799, 8, 13, 4, ROLE.blurple))
  s.push(`<path d="M1251 807a9 9 0 0 0 18 0M1260 816v4" stroke="${ROLE.blurple}" stroke-width="2" fill="none" stroke-linecap="round"/>`)
  ;[[1292, 6], [1297, 14], [1302, 9], [1307, 16], [1312, 7]].forEach(([x, h]) => s.push(bar(x, 808 - h / 2, 3, h, c.faint)))

  // Footer
  s.push(bar(560, 868, 70, 8, ROLE.blurple, 0.9))
  s.push(bar(640, 868, 150, 8, c.faint))
  s.push(bar(1150, 868, 70, 8, c.soft))
  s.push(bar(1232, 868, 46, 8, c.faint))
  s.push(bar(1290, 868, 36, 8, c.faint))

  return s.join('\n')
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><clipPath id="light"><polygon points="1160,0 ${W},0 ${W},${H} 960,${H}"/></clipPath></defs>
<g>${scene(DARK, 'dark')}</g>
<g clip-path="url(#light)">${scene(LIGHT, 'light')}</g>
</svg>`

writeFileSync(new URL('./preview.svg', import.meta.url), svg)
console.log('preview.svg written')
