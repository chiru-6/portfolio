# ♞ chiru. Your Move

My portfolio, played as a game of chess. Every white move opens a section, and the game ends in a real **Scholar's Mate**: `Qxf7#` is the contact page.

🔗 **Live:** https://portfolio-delta-black-88.vercel.app/

![Preview](public/og.png)

| Move | Piece | Section |
|---|---|---|
| 1. e4 | e-pawn | About |
| 2–5. Ra3 Rc3 Rc5 Ra5 | Rook lift | Experience (one internship per move) |
| 6–19. Nh3 Nf4 Ng6 Ne7 Nd5 Nb4 Na6 Nc5 Nb3 Nd4 Nf5 Nh6 Ng4 Ne3 | Knight tour | Projects (one project per jump) |
| 20. Bc4 | Bishop | Skills |
| 21. Qh5 | Queen | Highlights, live chess rating & a mate-in-one puzzle |
| 22–24. b4 b5 b6 | b-pawn march | Education (b8 = promotion = my next internship) |
| 25. Qxf7# | Queen | Contact |

Every move is legal, and the final position really is checkmate.

## Features
- **3D board in pure CSS**: perspective transforms, billboarded SVG pieces I drew myself, a camera that turns as the game unfolds, and knights that hop
- Navigate by **scroll, swipe, arrow keys, the move list, the top nav, or by clicking a glowing piece**
- **Deep links** to any move (`#projects-3`, `#contact`)
- **Recruiter mode** (`?view=recruiter`): the whole portfolio on one clean, printable page
- **Neon and Classic wood** board themes, plus optional **synthesized move sounds** (Web Audio, no audio files)
- **Live chess rating** pulled from the chess.com / Lichess public APIs
- **Mate-in-one puzzle** easter egg
- Accessible: keyboard-friendly, reduced-motion support, ARIA labels, noscript fallback
- About **60 KB** of JS + CSS in total. No framework; vanilla TypeScript bundled with esbuild

## Edit content
Everything you read lives in [`src/content.ts`](src/content.ts). The game script is in [`src/game.ts`](src/game.ts).

## Develop
```bash
npm install
npm run dev        # rebuilds dist/ on save; serve it with any static server, e.g. `npx serve dist`
npm run build      # production build into dist/ (commit it, since Vercel serves dist/ directly)
npm run typecheck
```

## Deploy
Import the repo on [vercel.com](https://vercel.com). `vercel.json` already points it at `dist/`, so there's nothing to configure.

Contact form: set `formspreeId` in `src/content.ts` to receive messages through Formspree. While it's empty, the form opens the visitor's email app.
