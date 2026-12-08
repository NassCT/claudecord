// Claudecord palettes, after Discord's four default themes: Light, Ash, Dark and Onyx.

// Git states in Discord's colors: green added, red removed, yellow modified, blurple merged.
export const GIT = {
  added: '#23a55a',
  removed: '#f23f43',
  modified: '#f0b232',
  merged: '#5865f2',
  closed: '#f23f43',
  conflicting: '#f0b232',
  draft: '#80848e',
}

export const ROLES = { accent: '#5865f2', danger: '#f23f43', success: '#23a55a', warning: '#f0b232', pro: '#eb459e' }

// Each variant: the gray anchors of its mode, and the colors of your own message bubble.
export const VARIANTS = {
  light: {
    mode: 'light',
    anchors: {
      'surface-0': '#e3e5e8',
      'surface-1': '#f2f3f5',
      'surface-2': '#ffffff',
      'surface-3': '#ffffff',
      'text-primary': '#060607',
      'text-secondary': '#313338',
      'text-muted': '#4e5058',
    },
    bubble: { bg: '#e3e6ff', text: '#060607' },
  },
  ash: {
    mode: 'dark',
    anchors: {
      'surface-0': '#1e1f22',
      'surface-1': '#2b2d31',
      'surface-2': '#313338',
      'surface-3': '#383a40',
      'text-primary': '#f2f3f5',
      'text-secondary': '#dbdee1',
      'text-muted': '#b5bac1',
    },
    bubble: { bg: '#3c4270', text: '#f2f3f5' },
  },
  dark: {
    mode: 'dark',
    anchors: {
      'surface-0': '#111113',
      'surface-1': '#18181b',
      'surface-2': '#1c1c20',
      'surface-3': '#26262b',
      'text-primary': '#efeff1',
      'text-secondary': '#cdced3',
      'text-muted': '#a3a4ab',
    },
    bubble: { bg: '#2c3060', text: '#efeff1' },
  },
  onyx: {
    mode: 'dark',
    anchors: {
      'surface-0': '#000000',
      'surface-1': '#08080a',
      'surface-2': '#0d0d0f',
      'surface-3': '#18181b',
      'text-primary': '#f2f3f5',
      'text-secondary': '#cfd0d5',
      'text-muted': '#a3a4ab',
    },
    bubble: { bg: '#20244f', text: '#f2f3f5' },
  },
}
