import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { PALETTE } from './palette.js'

const { theme, problems } = makeColors(PALETTE)

// Couleurs seules : la base, au cas où le style n'est pas pris en charge.
const BASE: ThemeSetArgs = { colors: theme }

// Discord : messages à plat, texte 16/22 en sans-serif, cartes discrètes.
const LOOK: ThemeSetArgs = {
  ...BASE,
  style: {
    Text: { fontFamily: ['sans'], fontSize: 16, lineHeight: 22 },
    Heading: { fontFamily: ['sans'], fontWeight: 'bold' },
    UserMessage: { backgroundColor: 'surface-1', radius: 8, paddingX: 14, paddingY: 10 },
    AssistantMessage: { paddingX: 4 },
    ToolUse: { backgroundColor: 'surface-1', radius: 4, paddingX: 10, paddingY: 4 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(BASE)
    }
    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
