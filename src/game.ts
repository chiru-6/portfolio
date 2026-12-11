// The portfolio is a real game: Scholar's Mate with a scenic route.
// Every white move opens a section, and Qxf7# is the contact page.
import type { PieceType } from "./pieces";

export type SectionId =
  | "opening" | "about" | "experience" | "projects" | "skills" | "highlights" | "education" | "contact";

export interface Piece {
  id: string;
  type: PieceType;
  color: "w" | "b";
  square: string;
  section?: SectionId; // clicking this piece jumps to the section
}

export interface Step {
  section: SectionId;
  sub: number;        // index within the section (e.g. which project)
  piece: string;      // id of the moving piece
  to: string;
  san: string;        // move in chess notation
  capture?: string;   // id of the captured piece
}

export const SECTIONS: { id: SectionId; label: string; piece: PieceType; blurb: string }[] = [
  { id: "about", label: "About", piece: "p", blurb: "The e-pawn: every game starts here" },
  { id: "experience", label: "Experience", piece: "r", blurb: "The rook lifts, one internship at a time" },
  { id: "projects", label: "Projects", piece: "n", blurb: "The knight jumps between builds" },
  { id: "skills", label: "Skills", piece: "b", blurb: "The bishop: long diagonals of range" },
  { id: "highlights", label: "Highlights", piece: "q", blurb: "The queen: awards & wins" },
  { id: "education", label: "Education", piece: "p", blurb: "The b-pawn marches toward promotion" },
  { id: "contact", label: "Contact", piece: "k", blurb: "Checkmate. Let's talk" },
];

export const INITIAL: Piece[] = [
  // White
  { id: "wR", type: "r", color: "w", square: "a1", section: "experience" },
  { id: "wNb", type: "n", color: "w", square: "b1" },
  { id: "wBc", type: "b", color: "w", square: "c1" },
  { id: "wQ", type: "q", color: "w", square: "d1", section: "highlights" },
  { id: "wK", type: "k", color: "w", square: "e1" },
  { id: "wB", type: "b", color: "w", square: "f1", section: "skills" },
  { id: "wN", type: "n", color: "w", square: "g1", section: "projects" },
  { id: "wRh", type: "r", color: "w", square: "h1" },
  { id: "wPb", type: "p", color: "w", square: "b2", section: "education" },
  { id: "wPc", type: "p", color: "w", square: "c2" },
  { id: "wPd", type: "p", color: "w", square: "d2" },
  { id: "wPe", type: "p", color: "w", square: "e2", section: "about" },
  { id: "wPf", type: "p", color: "w", square: "f2" },
  { id: "wPg", type: "p", color: "w", square: "g2" },
  { id: "wPh", type: "p", color: "w", square: "h2" },
  // Black, already committed to a (soon regrettable) setup
  { id: "bRa", type: "r", color: "b", square: "a8" },
  { id: "bBc", type: "b", color: "b", square: "c8" },
  { id: "bQ", type: "q", color: "b", square: "d8" },
  { id: "bK", type: "k", color: "b", square: "e8", section: "contact" },
  { id: "bBf", type: "b", color: "b", square: "f8" },
  { id: "bRh", type: "r", color: "b", square: "h8" },
  { id: "bNc", type: "n", color: "b", square: "c6" },
  { id: "bNf", type: "n", color: "b", square: "f6" },
  { id: "bPa", type: "p", color: "b", square: "a7" },
  { id: "bPb", type: "p", color: "b", square: "b7" },
  { id: "bPc", type: "p", color: "b", square: "c7" },
  { id: "bPd", type: "p", color: "b", square: "d7" },
  { id: "bPe", type: "p", color: "b", square: "e5" },
  { id: "bPf", type: "p", color: "b", square: "f7" },
  { id: "bPg", type: "p", color: "b", square: "g7" },
  { id: "bPh", type: "p", color: "b", square: "h7" },
];

export const STEPS: Step[] = [
  { section: "opening", sub: 0, piece: "", to: "", san: "" },
  { section: "about", sub: 0, piece: "wPe", to: "e4", san: "e4" },
  { section: "experience", sub: 0, piece: "wR", to: "a3", san: "Ra3" },
  { section: "experience", sub: 1, piece: "wR", to: "c3", san: "Rc3" },
  { section: "experience", sub: 2, piece: "wR", to: "c5", san: "Rc5" },
  { section: "experience", sub: 3, piece: "wR", to: "a5", san: "Ra5" },
  { section: "projects", sub: 0, piece: "wN", to: "h3", san: "Nh3" },
  { section: "projects", sub: 1, piece: "wN", to: "f4", san: "Nf4" },
  { section: "projects", sub: 2, piece: "wN", to: "g6", san: "Ng6" },
  { section: "projects", sub: 3, piece: "wN", to: "e7", san: "Ne7" },
  { section: "projects", sub: 4, piece: "wN", to: "d5", san: "Nd5" },
  { section: "projects", sub: 5, piece: "wN", to: "b4", san: "Nb4" },
  { section: "projects", sub: 6, piece: "wN", to: "a6", san: "Na6" },
  { section: "projects", sub: 7, piece: "wN", to: "c5", san: "Nc5" },
  { section: "projects", sub: 8, piece: "wN", to: "b3", san: "Nb3" },
  { section: "projects", sub: 9, piece: "wN", to: "d4", san: "Nd4" },
  { section: "projects", sub: 10, piece: "wN", to: "f5", san: "Nf5" },
  { section: "projects", sub: 11, piece: "wN", to: "h6", san: "Nh6" },
  { section: "projects", sub: 12, piece: "wN", to: "g4", san: "Ng4" },
  { section: "projects", sub: 13, piece: "wN", to: "e3", san: "Ne3" },
  { section: "skills", sub: 0, piece: "wB", to: "c4", san: "Bc4" },
  { section: "highlights", sub: 0, piece: "wQ", to: "h5", san: "Qh5" },
  { section: "education", sub: 0, piece: "wPb", to: "b4", san: "b4" },
  { section: "education", sub: 1, piece: "wPb", to: "b5", san: "b5" },
  { section: "education", sub: 2, piece: "wPb", to: "b6", san: "b6" },
  { section: "contact", sub: 0, piece: "wQ", to: "f7", san: "Qxf7#", capture: "bPf" },
];

/** Board state after playing the first `upto` steps. */
export function positionAt(upto: number): { pieces: Piece[]; last?: { from: string; to: string } } {
  const pieces = INITIAL.map((p) => ({ ...p }));
  let last: { from: string; to: string } | undefined;
  for (let i = 1; i <= upto && i < STEPS.length; i++) {
    const step = STEPS[i];
    const mover = pieces.find((p) => p.id === step.piece)!;
    if (step.capture) {
      const captured = pieces.find((p) => p.id === step.capture);
      if (captured) captured.square = "x";
    }
    last = { from: mover.square, to: step.to };
    mover.square = step.to;
  }
  return { pieces, last };
}

export function firstStepOf(section: SectionId): number {
  return STEPS.findIndex((s) => s.section === section);
}

export function squareToXY(square: string): { x: number; y: number } {
  return { x: square.charCodeAt(0) - 97, y: 8 - Number(square[1]) };
}
