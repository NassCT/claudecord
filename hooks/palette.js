// Claudecord : palette aux couleurs de Discord (sombre « Dark » actuel + clair), couleurs de rôle Discord.
export const PALETTE = {
  label: 'Claudecord',
  roles: { accent: '#5865f2', danger: '#f23f43', success: '#23a55a', warning: '#f0b232', pro: '#eb459e' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e3e5e8',
        'surface-1': '#f2f3f5',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#060607',
        'text-secondary': '#313338',
        'text-muted': '#4e5058',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1e1f22',
        'surface-1': '#2b2d31',
        'surface-2': '#313338',
        'surface-3': '#383a40',
        'text-primary': '#f2f3f5',
        'text-secondary': '#dbdee1',
        'text-muted': '#b5bac1',
      },
    },
  },
}
