# Claudecord

[English](README.md) · **Français**

![Aperçu de Claudecord : mode sombre et mode clair](docs/preview.png)

**Claude + Discord.** Un thème pour l'app Claude (desktop et mobile) aux couleurs de Discord : les mêmes gris bleutés, l'accent « blurple » et des messages à plat, pour retrouver l'ambiance d'un serveur Discord en discutant avec Claude.

> Projet non officiel, non affilié à Discord Inc. ni à Anthropic. Le thème reprend seulement une palette de couleurs : aucun logo, police ni illustration de Discord.

## Prérequis

- L'**app de bureau Claude**, dans son onglet **Code** : le thème est un plugin Claude Code, il colore donc les sessions Code. Ton offre Claude doit inclure Claude Code.
- Il ne s'affiche pas dans un terminal : là, le plugin s'installe mais ne dessine rien.

## Installation

1. **Dans l'app de bureau**, dans une session Code : clique sur **+** à côté de la zone de message, puis **Plugins**, **Add marketplace** avec `NassCT/claudecord`, puis **Add plugin**.

   Ou depuis un terminal, si la commande `claude` est installée :

   ```
   claude plugin install claudecord --marketplace NassCT/claudecord
   ```

2. **Ouvre une nouvelle session Code** (ou redémarre l'app). Une session déjà ouverte ne charge pas les nouveaux plugins : `/claudecord` n'y existera pas.
3. C'est tout : le thème (Cendres) s'applique tout seul au début de chaque session. Pour en choisir un autre, voir plus bas.

## Variantes

Comme Discord, Claudecord existe en quatre thèmes, plus une option de synchronisation :

| Commande | Thème | Fond | Discussion |
| --- | --- | --- | --- |
| `/claudecord clair` | Clair | `#E3E5E8` | `#FFFFFF` |
| `/claudecord cendres` | Cendres (par défaut) | `#1E1F22` | `#313338` |
| `/claudecord sombre` | Sombre | `#111113` | `#1C1C20` |
| `/claudecord onyx` | Onyx (noir pur, pour écrans OLED) | `#000000` | `#0D0D0F` |
| `/claudecord auto` | Synchronisé avec le système : Clair le jour, Cendres la nuit | | |

`/claudecord` seul affiche le choix actuel. Ton choix est gardé pour tes prochaines sessions. Les noms anglais marchent aussi : `light`, `ash`, `dark`.

Accents dans toutes les variantes : blurple `#5865F2`, rouge `#F23F43`, vert `#23A55A`, jaune `#F0B232`, rose `#EB459E` (aussi utilisés pour la coloration du code).

Les réponses sont à plat, en sans-serif à la taille de l'app ; tes messages ressortent dans une bulle encadrée de blurple, et les appels d'outils sont dans des encadrés façon embed.

## Détails

- **Couleurs Git** de Discord : vert pour les lignes ajoutées, rouge pour les supprimées, jaune pour les modifiées, blurple pour les fusions.
- **Titres façon Discord** : en gras, comme les titres Markdown de Discord. Les tailles de texte restent celles de l'app.
- **Indicateur de saisie** : pendant que Claude travaille, l'app de bureau affiche les trois points animés de Discord et « **Claude** is typing… » (ou « is thinking… ») ; pendant un outil, il affiche le texte de l'app après Claude, par exemple « **Claude** · Lecture de preview.png… ».
- L'indicateur est en anglais par défaut : `/claudecord fr` le passe en français (« est en train d'écrire… », « réfléchit… »), `/claudecord en` le remet en anglais.

## Personnaliser

Modifie `hooks/palette.js` pour changer les couleurs d'une variante, et `hooks/register.ts` pour le style des messages.

Le thème ne s'affiche que dans les apps desktop et mobile de Claude, pas dans le terminal.

## Licence

MIT, voir [LICENSE](LICENSE).
