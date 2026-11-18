// Hand-drawn SVG chess pieces (original artwork, viewBox 0 0 100 130).
export type PieceType = "p" | "n" | "b" | "r" | "q" | "k";

const BASE = `
  <path d="M18 118 h64 a5 5 0 0 1 5 5 v3 h-74 v-3 a5 5 0 0 1 5 -5z"/>
  <path d="M24 108 h52 l4 10 h-60z"/>`;

const SHAPES: Record<PieceType, string> = {
  p: `
    <circle cx="50" cy="38" r="15"/>
    <path d="M38 54 h24 l-2 6 h-20z"/>
    <path d="M40 60 h20 c2 18 10 32 16 48 h-52 c6 -16 14 -30 16 -48z"/>`,
  r: `
    <path d="M24 16 h11 v9 h8 v-9 h14 v9 h8 v-9 h11 v24 h-52z"/>
    <path d="M30 40 h40 l-3 8 h-34z"/>
    <path d="M33 48 h34 l4 60 h-42z"/>`,
  b: `
    <circle cx="50" cy="11" r="6"/>
    <path d="M50 18 c15 12 20 26 14 40 h-28 c-6 -14 -1 -28 14 -40z"/>
    <path d="M36 58 h28 l-3 7 h-22z"/>
    <path d="M40 65 h20 c2 16 9 28 15 43 h-50 c6 -15 13 -27 15 -43z"/>`,
  n: `
    <path d="M28 108 c2 -16 8 -26 16 -34 c-8 2 -16 6 -20 2 c-6 -6 2 -16 10 -24 c6 -6 10 -14 12 -22 l4 -12 l6 10 c18 4 30 18 30 40 c0 16 -4 28 -6 40z"/>
    <circle cx="46" cy="38" r="3.2" class="cut"/>
    <path d="M58 26 c10 6 16 18 16 30" class="mane"/>`,
  q: `
    <circle cx="20" cy="30" r="6"/><circle cx="35" cy="20" r="6"/><circle cx="50" cy="16" r="6"/>
    <circle cx="65" cy="20" r="6"/><circle cx="80" cy="30" r="6"/>
    <path d="M20 34 l12 30 l3 -40 l10 36 l5 -40 l5 40 l10 -36 l3 40 l12 -30 l-8 38 h-44z"/>
    <path d="M30 72 h40 l-3 7 h-34z"/>
    <path d="M34 79 h32 l8 29 h-48z"/>`,
  k: `
    <path d="M46 4 h8 v8 h8 v8 h-8 v10 h-8 v-10 h-8 v-8 h8z"/>
    <path d="M50 30 c18 0 30 8 30 20 c0 10 -8 18 -12 24 h-36 c-4 -6 -12 -14 -12 -24 c0 -12 12 -20 30 -20z"/>
    <path d="M30 74 h40 l-3 7 h-34z"/>
    <path d="M34 81 h32 l8 27 h-48z"/>`,
};

export const PIECE_NAMES: Record<PieceType, string> = {
  p: "Pawn", n: "Knight", b: "Bishop", r: "Rook", q: "Queen", k: "King",
};

export function pieceSvg(type: PieceType, color: "w" | "b"): string {
  return `<svg viewBox="0 0 100 130" class="piece-svg ${color}" aria-hidden="true">
    <g class="body">${SHAPES[type]}${BASE}</g></svg>`;
}

/** Unicode glyphs for the move list and small UI. */
export const GLYPH: Record<PieceType, string> = {
  k: "♔", q: "♕", r: "♖", b: "♗", n: "♘", p: "♙",
};
