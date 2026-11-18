// Live chess rating + the mate-in-one puzzle.
import { PROFILE } from "./content";
import { pieceSvg, type PieceType } from "./pieces";

// ------------------------------------------------------------------ live rating
type Rating = { label: string; value: number };
let ratingCache: { site: string; url: string; ratings: Rating[] } | null | undefined;

async function fetchJson(url: string): Promise<unknown | null> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: "application/json" } });
    clearTimeout(timer);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

async function loadRatings() {
  if (ratingCache !== undefined) return ratingCache;
  const user = PROFILE.chessUsername;

  const chessCom = (await fetchJson(`https://api.chess.com/pub/player/${user}/stats`)) as
    Record<string, { last?: { rating: number }; highest?: { rating: number } }> | null;
  if (chessCom) {
    const pick: [string, string][] = [["chess_rapid", "Rapid"], ["chess_blitz", "Blitz"], ["chess_bullet", "Bullet"], ["chess_daily", "Daily"]];
    const ratings = pick
      .filter(([k]) => chessCom[k]?.last?.rating)
      .map(([k, label]) => ({ label, value: chessCom[k].last!.rating }));
    if (chessCom.tactics?.highest?.rating) ratings.push({ label: "Puzzles", value: chessCom.tactics.highest.rating });
    if (ratings.length) {
      return (ratingCache = { site: "chess.com", url: `https://www.chess.com/member/${user}`, ratings });
    }
  }

  const lichess = (await fetchJson(`https://lichess.org/api/user/${user}`)) as
    { perfs?: Record<string, { rating: number; games: number }> } | null;
  if (lichess?.perfs) {
    const pick: [string, string][] = [["rapid", "Rapid"], ["blitz", "Blitz"], ["bullet", "Bullet"], ["classical", "Classical"], ["puzzle", "Puzzles"]];
    const ratings = pick
      .filter(([k]) => lichess.perfs![k]?.games)
      .map(([k, label]) => ({ label, value: lichess.perfs![k].rating }));
    if (ratings.length) {
      return (ratingCache = { site: "lichess", url: `https://lichess.org/@/${user}`, ratings });
    }
  }
  return (ratingCache = null);
}

export async function mountRating(el: HTMLElement | null) {
  if (!el) return;
  const data = await loadRatings();
  if (!el.isConnected) return;
  if (!data) {
    el.innerHTML = `<p class="rating-head">♞ <b>Chess</b></p>
      <p class="small">2025 inter-department champion. Find me online as <b>${PROFILE.chessUsername}</b> and send a challenge.</p>`;
    return;
  }
  el.innerHTML = `
    <p class="rating-head">♞ <b>Live rating</b> <span class="muted small">on ${data.site}</span></p>
    <div class="rating-grid">${data.ratings.slice(0, 4).map((r) =>
      `<div><span class="mono">${r.value}</span><small>${r.label}</small></div>`).join("")}</div>
    <a class="small" href="${data.url}" target="_blank" rel="noopener">Challenge ${PROFILE.chessUsername} ↗</a>`;
}

// ------------------------------------------------------------------ puzzle
// Back-rank mate: White Ra1, Kg1, pawns f2 g2 h2 vs Black Kg8, pawns f7 g7 h7.
const PUZZLE: Record<string, [PieceType, "w" | "b"]> = {
  a1: ["r", "w"], g1: ["k", "w"], f2: ["p", "w"], g2: ["p", "w"], h2: ["p", "w"],
  g8: ["k", "b"], f7: ["p", "b"], g7: ["p", "b"], h7: ["p", "b"],
};
const SOLUTION = { from: "a1", to: "a8" };

export function mountPuzzle(el: HTMLElement | null, msg: HTMLElement | null, onSolved: () => void) {
  if (!el) return;
  let selected: string | null = null;
  let solved = false;
  const position = { ...PUZZLE };

  function draw() {
    let html = "";
    for (let r = 8; r >= 1; r--) {
      for (let f = 0; f < 8; f++) {
        const sq = String.fromCharCode(97 + f) + r;
        const dark = (f + r) % 2 === 0;
        const piece = position[sq];
        html += `<button class="psq ${dark ? "dark" : "light"} ${selected === sq ? "sel" : ""} ${solved && sq === SOLUTION.to ? "win" : ""}"
          data-sq="${sq}" aria-label="${sq}${piece ? " " + piece[1] + piece[0] : ""}">${piece ? pieceSvg(piece[0], piece[1]) : ""}</button>`;
      }
    }
    el!.innerHTML = html;
  }

  el.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(".psq");
    if (!btn || solved) return;
    const sq = btn.dataset.sq!;
    const piece = position[sq];
    if (!selected) {
      if (piece && piece[1] === "w") selected = sq;
      else if (msg) msg.textContent = "Pick one of White's pieces first.";
    } else if (sq === selected) {
      selected = null;
    } else if (piece && piece[1] === "w") {
      selected = sq;
    } else {
      if (selected === SOLUTION.from && sq === SOLUTION.to) {
        position[sq] = position[selected];
        delete position[selected];
        solved = true;
        if (msg) msg.innerHTML = "<b>Ra8#</b>. Back-rank mate! You spot weaknesses fast. We'd work well together.";
        onSolved();
      } else if (msg) {
        msg.textContent = "Not quite. Look at Black's king: it has no escape squares…";
      }
      selected = null;
    }
    draw();
  });
  draw();
}
