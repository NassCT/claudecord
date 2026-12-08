# Claudecord

**Claude + Discord.** Un thème pour l'app Claude (desktop et mobile) aux couleurs de Discord : les mêmes gris bleutés, l'accent « blurple » et des messages à plat, pour retrouver l'ambiance d'un serveur Discord en discutant avec Claude.

> Projet non officiel, non affilié à Discord Inc. ni à Anthropic. Le thème reprend seulement une palette de couleurs : aucun logo, police ni illustration de Discord.

## Installation

Dans une session Claude Code (terminal) :

```
/plugin install claudecord --marketplace NassCT/claudecord
```

Depuis un shell :

```
claude plugin install claudecord --marketplace NassCT/claudecord
```

Dans l'app desktop : clique sur **+** à côté de la zone de message, puis **Plugins**, **Add marketplace** avec `NassCT/claudecord`, puis **Add plugin**.

Le thème s'applique tout seul au début de chaque session.

## Couleurs

| Rôle | Sombre | Clair |
| --- | --- | --- |
| Fond | `#1E1F22` | `#E3E5E8` |
| Panneaux | `#2B2D31` | `#F2F3F5` |
| Discussion | `#313338` | `#FFFFFF` |
| Menus | `#383A40` | `#FFFFFF` |
| Texte | `#F2F3F5` | `#060607` |

Accents : blurple `#5865F2`, rouge `#F23F43`, vert `#23A55A`, jaune `#F0B232`, rose `#EB459E` (aussi utilisés pour la coloration du code).

Les messages sont à plat en sans-serif 16 pt ; tes messages sont dans une carte discrète et les appels d'outils dans des encadrés façon embed.

## Personnaliser

Modifie `hooks/palette.js` pour changer une teinte, et `hooks/register.ts` pour le style des messages.

Le thème ne s'affiche que dans les apps desktop et mobile de Claude, pas dans le terminal.

## Licence

MIT, voir [LICENSE](LICENSE).
