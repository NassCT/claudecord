# Claudecord

**English** · [Français](README.fr.md)

![Claudecord preview: dark and light mode](docs/preview.png)

**Claude + Discord.** A theme for the Claude app (desktop and mobile) in Discord's colors: the same blue-grey surfaces, the "blurple" accent and flat messages, so chatting with Claude feels like hanging out in a Discord server.

> Unofficial project, not affiliated with Discord Inc. or Anthropic. The theme only reuses a color palette: no Discord logo, font or artwork.

## Requirements

- The **Claude desktop app**, in its **Code** tab: the theme is a Claude Code plugin, so it colors Code sessions. Your Claude plan needs to include Claude Code.
- It does not show in a terminal: there, the plugin installs but draws nothing.

## Install

1. **In the desktop app**, in a Code session: click **+** next to the message box, then **Plugins**, **Add marketplace** with `NassCT/claudecord`, then **Add plugin**.

   Or from a terminal, if the `claude` command is installed:

   ```
   claude plugin install claudecord --marketplace NassCT/claudecord
   ```

2. **Open a new Code session** (or restart the app). A session that was already open does not load new plugins: `/claudecord` will not exist there.
3. That's it: the theme (Ash) applies itself at the start of every session. To pick another one, see below.

## Variants

Like Discord, Claudecord comes in four themes, plus a sync option:

| Command | Theme | Background | Chat |
| --- | --- | --- | --- |
| `/claudecord light` | Light | `#E3E5E8` | `#FFFFFF` |
| `/claudecord ash` | Ash (default) | `#1E1F22` | `#313338` |
| `/claudecord dark` | Dark | `#111113` | `#1C1C20` |
| `/claudecord onyx` | Onyx (pure black, for OLED screens) | `#000000` | `#0D0D0F` |
| `/claudecord auto` | Sync with system: Light by day, Ash by night | | |

`/claudecord` alone shows the current choice. Your pick is kept for your next sessions. French names work too: `clair`, `cendres`, `sombre`.

Accents in every variant: blurple `#5865F2`, red `#F23F43`, green `#23A55A`, yellow `#F0B232`, pink `#EB459E` (also used for code highlighting).

Replies are flat, in a sans-serif at the app's own size; your own messages stand out in a blurple-framed bubble, and tool calls sit in embed-style boxes.

## Details

- **Git colors** in Discord's palette: green for added lines, red for removed, yellow for modified, blurple for merged.
- **Discord-style headings**: bold, like Discord's markdown headers. Text sizes stay the app's own.
- **Typing indicator**: while Claude works, the desktop app shows Discord's three bouncing dots and "**Claude** is typing…" (or "is thinking…"); during a tool step, it shows the app's own words after Claude, such as "**Claude** · Reading preview.png…".
- The indicator is in English by default: `/claudecord fr` switches it to French, `/claudecord en` back.

## Customize

Edit `hooks/palette.js` to change a variant's colors, and `hooks/register.ts` for the message style.

The theme only shows in the Claude desktop and mobile apps, not in the terminal.

## License

MIT, see [LICENSE](LICENSE).
