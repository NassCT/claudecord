import { expect, test } from 'claude-code/testing'
import type { TestBody } from 'claude-code/testing'

type On = Parameters<TestBody>[1]

// The person typing `/claudecord <args>` at the prompt.
const typed = (args: string) => ({
  command: 'claudecord',
  args,
  origin: { kind: 'composer' as const },
  presentation: { isFullscreen: false, columns: 80 },
})

// Each hook here stands for the engine: it answers `$` calls with `{ value }`.
function engine(on: On, store: Record<string, unknown>, themes: unknown[]) {
  on('command.register', () => ({ value: { command: 'claudecord' } }))
  on('store.get', (_, e) => ({ value: store[e.key] }))
  on('store.set', (_, e) => {
    store[e.key] = e.value

    return { value: undefined }
  })
  on('theme.set', (_, e) => {
    themes.push(e)

    return { value: { isDrawn: true, requestId: 't' } }
  })
  on('ui.status', () => ({ value: undefined }))
  // A refused look lands here: no test may log one.
  on('ui.log', (_, e) => {
    throw new Error(`theme refused: ${JSON.stringify(e)}`)
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
}

test('starts in Ash, framed bubble, dark scheme', async ($, on) => {
  const themes: any[] = []
  engine(on, {}, themes)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const look = themes.at(-1)
  expect(look.overrideColorScheme).toBe('dark')
  expect(look.colors.inputs.dark['bg-user-message']).toBe('#3c4270')
  expect(look.style.UserMessage.borderColor).toBe('#5865f2')
  // Tool calls: the embed card with its blurple left bar.
  expect(look.style.ToolUse.fill.vector.paths[1].color).toBe('#5865f2')
  expect(look.style.ToolUse.fill.vector.slice).toBe(8)
})

test('/claudecord onyx switches and is kept', async ($, on) => {
  const store: Record<string, unknown> = {}
  const themes: any[] = []
  engine(on, store, themes)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ran: any = await $.command.run(typed('onyx'))
  expect(ran.text).toContain('Onyx')
  expect(store.variant).toBe('onyx')
  expect(themes.at(-1).colors.inputs.dark['bg-user-message']).toBe('#20244f')
})

test('French names work, and auto gives both modes', async ($, on) => {
  const store: Record<string, unknown> = {}
  const themes: any[] = []
  engine(on, store, themes)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  await $.command.run(typed('clair'))
  expect(store.variant).toBe('light')
  expect(themes.at(-1).overrideColorScheme).toBe('light')

  await $.command.run(typed('auto'))
  const look = themes.at(-1)
  expect(look.overrideColorScheme).toBe(undefined)
  expect(look.colors.inputs.light['bg-user-message']).toBe('#e3e6ff')
  expect(look.colors.inputs.dark['bg-user-message']).toBe('#3c4270')
})

test('an unknown name lists the choices and changes nothing', async ($, on) => {
  const store: Record<string, unknown> = { variant: 'dark' }
  const themes: any[] = []
  engine(on, store, themes)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ran: any = await $.command.run(typed('violet'))
  expect(ran.text).toContain('Unknown theme')
  expect(ran.text).toContain('● Dark (sombre)')
  expect(store.variant).toBe('dark')
})

const SPINNER = {
  plugin: 'claudecord',
  component: 'Spinner',
  props: { word: 'Working', message: null, suffix: '…', mode: 'responding' },
} as const

test('the spinner is a Discord typing indicator, in English then French', async ($, on) => {
  const store: Record<string, unknown> = {}
  engine(on, store, [])
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  let ui = await $.ui.mount({ ...SPINNER, surface: 'desktop' })
  expect((await ui.find({ type: 'Text', text: /is typing/ }))?.text).toContain('is typing')
  expect(await ui.find({ type: 'Svg' })).toBeTruthy()
  await ui.unmount()

  await $.command.run(typed('fr'))
  expect(store.lang).toBe('fr')
  ui = await $.ui.mount({ ...SPINNER, surface: 'desktop', props: { ...SPINNER.props, mode: 'thinking' } })
  expect((await ui.find({ type: 'Text', text: /réfléchit/ }))?.text).toContain('réfléchit')
  await ui.unmount()
})

test('a generic step in any language still names Claude', async ($, on) => {
  engine(on, {}, [])
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ui = await $.ui.mount({ ...SPINNER, surface: 'desktop', props: { ...SPINNER.props, mode: 'tool-use', word: 'En cours…' } })
  expect((await ui.find({ type: 'Text', text: /En cours/ }))?.text).toBe('Claude · En cours…')
  await ui.unmount()
})

test('a tool step keeps its own words', async ($, on) => {
  engine(on, {}, [])
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ui = await $.ui.mount({
    ...SPINNER,
    surface: 'desktop',
    props: { ...SPINNER.props, mode: 'tool-use', word: 'Reading preview.png' },
  })
  expect((await ui.find({ type: 'Text', text: /Reading preview\.png/ }))?.text).toBe('Claude · Reading preview.png…')
  await ui.unmount()
})
