import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { GIT, ROLES, VARIANTS } from './palette.js'
import type { Variant, VariantName } from './palette.js'

type Choice = VariantName | 'auto'

const CHOICES: { name: Choice; label: string; words: string[] }[] = [
  { name: 'light', label: 'Light (clair)', words: ['light', 'clair'] },
  { name: 'ash', label: 'Ash (cendres)', words: ['ash', 'cendres', 'cendre'] },
  { name: 'dark', label: 'Dark (sombre)', words: ['dark', 'sombre'] },
  { name: 'onyx', label: 'Onyx', words: ['onyx', 'black', 'noir', 'oled'] },
  { name: 'auto', label: 'Sync with system (auto)', words: ['auto', 'sync', 'system', 'systeme', 'système'] },
]
const DEFAULT: Choice = 'ash'
const KEY = 'variant'

type Lang = 'en' | 'fr'
const LANG_KEY = 'lang'
const WORDS: Record<Lang, { typing: string; thinking: string }> = {
  en: { typing: 'is typing…', thinking: 'is thinking…' },
  fr: { typing: "est en train d'écrire…", thinking: 'réfléchit…' },
}
// Read at session start and on /claudecord en|fr; a reload reads it again.
let lang: Lang = 'en'

// Discord's typing indicator: three dots that bounce in turn.
const DOTS = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="12" viewBox="0 0 30 12">
<style>
circle { fill: #949ba4; animation: hop 1.2s ease-in-out infinite; }
circle:nth-child(2) { animation-delay: 0.15s; }
circle:nth-child(3) { animation-delay: 0.3s; }
@keyframes hop { 0%, 60%, 100% { transform: translateY(0); opacity: 0.55; } 30% { transform: translateY(-3px); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { circle { animation: none; opacity: 0.8; } }
</style>
<circle cx="5" cy="7" r="3.5"/><circle cx="15" cy="7" r="3.5"/><circle cx="25" cy="7" r="3.5"/>
</svg>`

// Discord feel: flat replies, 16/22 sans-serif text, your own messages in a blurple-framed bubble.
const STYLE: ThemeSetArgs['style'] = {
  Text: { fontFamily: ['sans'], fontSize: 16, lineHeight: 22 },
  Heading: { fontFamily: ['sans'], fontWeight: 'bold', fontSize: 20, lineHeight: 26, letterSpacing: 0 },
  UserMessage: {
    backgroundColor: 'bg-user-message',
    color: 'text-user-message',
    borderColor: '#5865f2',
    borderWidth: 2,
    radius: 12,
    paddingX: 16,
    paddingY: 12,
  },
  AssistantMessage: { paddingX: 4 },
  // Tool calls as Discord embeds: a gray card with a blurple bar down its left edge.
  // Sliced in nine, so the corners draw once and the bar stretches to any height.
  ToolUse: {
    backgroundColor: 'surface-1',
    paddingLeft: 16,
    paddingRight: 10,
    paddingY: 6,
    fill: {
      vector: {
        viewBox: 24,
        slice: 8,
        paths: [
          { d: 'M4 0H20A4 4 0 0 1 24 4V20A4 4 0 0 1 20 24H4A4 4 0 0 1 0 20V4A4 4 0 0 1 4 0Z', color: 'surface-1' },
          { d: 'M4 0V24A4 4 0 0 1 0 20V4A4 4 0 0 1 4 0Z', color: '#5865f2' },
        ],
      },
    },
  },
}

const bubble = (v: Variant) => ({ 'bg-user-message': v.bubble.bg, 'text-user-message': v.bubble.text })

// The colors of one choice: a single mode for a variant, both halves for auto.
function colorsOf(choice: Choice): ThemeSetArgs {
  if (choice === 'auto') {
    const light = VARIANTS.light
    const dark = VARIANTS.ash
    const { theme } = makeColors({
      label: 'Claudecord',
      roles: ROLES,
      light: { gray: { anchors: light.anchors }, git: GIT },
      dark: { gray: { anchors: dark.anchors }, git: GIT },
    })

    return {
      colors: {
        ...theme,
        inputs: {
          light: { ...theme.inputs.light, ...bubble(light) },
          dark: { ...theme.inputs.dark, ...bubble(dark) },
        },
      },
    }
  }
  const variant = VARIANTS[choice]
  const { theme } = makeColors({
    label: `Claudecord ${choice}`,
    roles: ROLES,
    only: variant.mode,
    [variant.mode]: { gray: { anchors: variant.anchors }, git: GIT },
  })

  return {
    colors: { ...theme, inputs: { [variant.mode]: { ...theme.inputs[variant.mode], ...bubble(variant) } } },
    overrideColorScheme: variant.mode,
  }
}

function parse(args: string): Choice | undefined {
  const word = args.trim().toLowerCase()

  return CHOICES.find(one => one.words.includes(word))?.name
}

async function stored($: EngineInterface): Promise<Choice> {
  const value = await $.store.get(KEY)

  return CHOICES.some(one => one.name === value) ? (value as Choice) : DEFAULT
}

async function apply($: EngineInterface, choice: Choice) {
  const base = colorsOf(choice)
  let set
  try {
    set = await $.theme.set({ ...base, style: STYLE })
  } catch (error) {
    // A build that does not take `style`: colors alone.
    $.ui.log(String(error))
    set = await $.theme.set(base)
  }
  // No status line when it draws; the reason only while no app is attached.
  $.ui.status(set.isDrawn ? undefined : `claudecord: ${set.reason}`)

  return set.isDrawn
}

function menu(current: Choice) {
  const lines = CHOICES.map(one => `${one.name === current ? '●' : '○'} ${one.label}`)

  return [`Claudecord theme: ${lines.join('   ')}`, 'Switch with /claudecord light | ash | dark | onyx | auto · language: /claudecord en | fr'].join('\n')
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'claudecord',
      description: 'Claudecord theme: light, ash, dark, onyx, auto (clair, cendres, sombre); en | fr for the typing indicator',
    })
    lang = (await $.store.get(LANG_KEY)) === 'fr' ? 'fr' : 'en'
    await apply($, await stored($))

    return next(e)
  })

  // On the desktop, the turn's spinner becomes Discord's typing indicator.
  on('ui.render', { component: 'Spinner' }, ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }
    const { Box, Text, Svg } = $.ui.resolve(e)
    const { mode, message, word } = e.props
    // The app's own words for a tool step ("Reading preview.png", "Working"), without a trailing ellipsis.
    const step = (message ?? word).replace(/(…|\.\.\.)\s*$/, '').trim()
    const doing = mode === 'tool-use' && step !== '' ? `· ${step}…` : mode === 'thinking' ? WORDS[lang].thinking : WORDS[lang].typing

    return (
      <Box flexDirection="row" alignItems="center" gap={1}>
        <Svg source={DOTS} alt="" width={30} height={12} />
        <Text>
          <Text weight="bold">Claude</Text>
          <Text dimColor> {doing}</Text>
        </Text>
      </Box>
    )
  })

  // The desktop or mobile app often attaches after the session starts: set the look again then.
  on('session.attach', async ($, e, next) => {
    if (e.surface === 'desktop' || e.surface === 'mobile') {
      await apply($, await stored($))
    }

    return next(e)
  })

  on('command.run', { command: 'claudecord' }, async ($, e) => {
    if (e.args.trim() === '') {
      return { text: menu(await stored($)) }
    }
    const word = e.args.trim().toLowerCase()

    if (word === 'en' || word === 'fr') {
      lang = word
      await $.store.set(LANG_KEY, word)

      return { text: word === 'fr' ? 'Claudecord : indicateur en français.' : 'Claudecord: indicator in English.' }
    }
    const choice = parse(e.args)

    if (choice === undefined) {
      return { text: `Unknown theme "${e.args.trim()}".\n${menu(await stored($))}` }
    }
    await $.store.set(KEY, choice)
    const isDrawn = await apply($, choice)
    const label = CHOICES.find(one => one.name === choice)?.label ?? choice

    return {
      text: isDrawn
        ? `Claudecord: ${label}. Kept for your next sessions.`
        : `Claudecord: ${label} saved; it shows once the desktop or mobile app is attached.`,
    }
  })
}
