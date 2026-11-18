import "./styles.css";
import { PROFILE } from "./content";
import { firstStepOf, INITIAL, positionAt, SECTIONS, squareToXY, STEPS, type SectionId } from "./game";
import { GLYPH, PIECE_NAMES, pieceSvg } from "./pieces";
import { renderPanel, renderRecruiter } from "./sections";
import { playMate, playMove, setSound, soundOn } from "./audio";
import { mountPuzzle, mountRating } from "./extras";

const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector<T>(sel)!;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* ignore */ } },
};

// Camera angle per section, so the board slowly turns as the game unfolds.
const CAMERA: Record<SectionId, { rz: number; rx: number }> = {
  opening: { rz: -18, rx: 56 },
  about: { rz: -10, rx: 52 },
  experience: { rz: -26, rx: 50 },
  projects: { rz: 14, rx: 52 },
  skills: { rz: -6, rx: 50 },
  highlights: { rz: 20, rx: 54 },
  education: { rz: -30, rx: 52 },
  contact: { rz: 8, rx: 58 },
};

let current = -1;

// ------------------------------------------------------------------ board
function buildBoard() {
  const board = $("#board");
  let squares = "";
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const sq = String.fromCharCode(97 + x) + (8 - y);
      const dark = (x + y) % 2 === 1;
      const fileLabel = y === 7 ? `<span class="coord f">${sq[0]}</span>` : "";
      const rankLabel = x === 0 ? `<span class="coord r">${sq[1]}</span>` : "";
      squares += `<div class="sq ${dark ? "dark" : "light"}" data-sq="${sq}" style="--x:${x};--y:${y}">${fileLabel}${rankLabel}</div>`;
    }
  }
  const pieces = INITIAL.map((p) => {
    const section = p.section ? SECTIONS.find((s) => s.id === p.section) : undefined;
    const label = section ? `${section.label} · ${PIECE_NAMES[p.type]}` : "";
    const tag = section ? "button" : "div";
    return `<${tag} class="piece ${p.color} ${section ? "nav" : ""}" data-id="${p.id}" ${section ? `data-goto-section="${section.id}" aria-label="Go to ${section.label}"` : 'aria-hidden="true"'}>
      <span class="shadow"></span>
      <span class="lift"><span class="fig">${pieceSvg(p.type, p.color)}${label ? `<span class="tip">${label}</span>` : ""}</span></span>
    </${tag}>`;
  }).join("");
  board.innerHTML = `<div class="squares">${squares}</div><div class="pieces">${pieces}</div>`;
}

function updateBoard(index: number) {
  const { pieces, last } = positionAt(index);
  const step = STEPS[index];
  const cam = CAMERA[step.section];
  const wrap = $("#boardwrap");

  // Pan gently toward the square that just moved.
  const focus = step.to ? squareToXY(step.to) : { x: 3.5, y: 3.5 };
  wrap.style.setProperty("--rz", `${cam.rz}deg`);
  wrap.style.setProperty("--rx", `${cam.rx}deg`);
  wrap.style.setProperty("--fx", `${(3.5 - focus.x) * 0.3}`);
  wrap.style.setProperty("--fy", `${(3.5 - focus.y) * 0.3}`);

  for (const p of pieces) {
    const el = document.querySelector<HTMLElement>(`.piece[data-id="${p.id}"]`);
    if (!el) continue;
    if (p.square === "x") {
      el.classList.add("captured");
      continue;
    }
    el.classList.remove("captured");
    const { x, y } = squareToXY(p.square);
    el.style.setProperty("--x", String(x));
    el.style.setProperty("--y", String(y));
    const hopper = index > current ? step.piece : STEPS[current]?.piece;
    if (current !== -1 && p.id === hopper) {
      el.classList.remove("hop");
      void el.offsetWidth; // restart the hop animation
      el.classList.add("hop");
    }
    el.classList.toggle("active", !!p.section && p.section === step.section);
  }
  document.querySelector(`.piece[data-id="bK"]`)?.classList.toggle("mated", step.section === "contact");

  document.querySelectorAll(".sq.last").forEach((s) => s.classList.remove("last"));
  if (last) {
    document.querySelector(`.sq[data-sq="${last.from}"]`)?.classList.add("last");
    document.querySelector(`.sq[data-sq="${last.to}"]`)?.classList.add("last");
  }
  document.querySelectorAll(".sq.check").forEach((s) => s.classList.remove("check"));
  if (step.section === "contact") document.querySelector(`.sq[data-sq="e8"]`)?.classList.add("check");
}

// ------------------------------------------------------------------ move list + nav
function updateMoveList(index: number) {
  const list = $("#movelist-items");
  list.innerHTML = STEPS.slice(1).map((s, i) => {
    const n = i + 1;
    const piece = INITIAL.find((p) => p.id === s.piece)!;
    const section = SECTIONS.find((x) => x.id === s.section)!;
    const state = n === index ? "now" : n < index ? "played" : "future";
    return `<li class="${state}"><button data-goto="${n}"><span class="mono n">${n}.</span><span class="mono san">${s.san}</span><span class="glyph">${GLYPH[piece.type]}</span><span class="lbl">${section.label}</span></button></li>`;
  }).join("");
  list.querySelector(".now")?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });

  const section = STEPS[index].section;
  document.querySelectorAll<HTMLElement>(".section-nav button").forEach((b) => {
    b.classList.toggle("on", b.dataset.gotoSection === section);
  });
  $("#progress-bar").style.width = `${(index / (STEPS.length - 1)) * 100}%`;
  const prev = $<HTMLButtonElement>("#prev");
  const next = $<HTMLButtonElement>("#next");
  prev.disabled = index === 0;
  next.disabled = index === STEPS.length - 1;
  const nextStep = STEPS[index + 1];
  $("#next-label").textContent = nextStep
    ? `${nextStep.san} · ${SECTIONS.find((s) => s.id === nextStep.section)!.label}`
    : "Game over";
}

// ------------------------------------------------------------------ panel
function updatePanel(index: number, direction: number) {
  const body = $("#panel-body");
  const apply = () => {
    body.innerHTML = renderPanel(index);
    body.scrollTop = 0;
    body.classList.remove("out-up", "out-down");
    body.classList.add(direction >= 0 ? "in-up" : "in-down");
    requestAnimationFrame(() => body.classList.remove("in-up", "in-down"));
    const section = STEPS[index].section;
    if (section === "highlights") {
      mountRating(document.getElementById("chess-rating"));
      mountPuzzle(document.getElementById("puzzle"), document.getElementById("puzzle-msg"), () => playMate());
    }
    if (section === "contact") wireContactForm();
  };
  if (current === -1 || reduceMotion) return apply();
  body.classList.add(direction >= 0 ? "out-up" : "out-down");
  setTimeout(apply, 160);
}

function goTo(index: number, opts: { sound?: boolean; updateHash?: boolean } = {}) {
  index = Math.max(0, Math.min(STEPS.length - 1, index));
  if (index === current) return;
  const direction = index - current;
  const section = STEPS[index].section;
  updateBoard(index);
  updatePanel(index, direction);
  updateMoveList(index);
  document.body.dataset.section = section;
  if (opts.sound !== false && current !== -1) {
    if (section === "contact") playMate(); else playMove(Math.abs(direction) > 1);
  }
  current = index;
  if (opts.updateHash !== false) {
    const step = STEPS[index];
    const hash = index === 0 ? "" : `#${step.section}${step.sub ? "-" + (step.sub + 1) : ""}`;
    history.replaceState(null, "", hash || location.pathname + location.search);
  }
}

function gotoSection(section: SectionId, sub = 0) {
  const first = firstStepOf(section);
  goTo(first + sub);
}

function indexFromHash(): number {
  const m = location.hash.match(/^#([a-z]+)(?:-(\d+))?$/);
  if (!m) return 0;
  const first = firstStepOf(m[1] as SectionId);
  if (first < 0) return 0;
  const sub = m[2] ? Number(m[2]) - 1 : 0;
  const idx = first + sub;
  return STEPS[idx]?.section === m[1] ? idx : first;
}

// ------------------------------------------------------------------ contact form
function wireContactForm() {
  const form = document.getElementById("contact-form") as HTMLFormElement | null;
  const msg = document.getElementById("form-msg");
  if (!form || !msg) return;
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!PROFILE.formspreeId) {
      const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n${data.name} · ${data.email}`);
      location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      msg.textContent = "Opening your email app…";
      return;
    }
    msg.textContent = "Sending…";
    try {
      const res = await fetch(`https://formspree.io/f/${PROFILE.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      msg.textContent = "Thanks! Your message is on its way. I'll reply soon.";
    } catch {
      msg.innerHTML = `Couldn't send right now. Email me directly at <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>.`;
    }
  });
}

// ------------------------------------------------------------------ recruiter mode
function setRecruiter(open: boolean) {
  const panel = $("#recruiter");
  if (open) {
    if (!panel.dataset.ready) {
      $("#recruiter-content").innerHTML = renderRecruiter();
      panel.dataset.ready = "1";
    }
    panel.hidden = false;
    document.body.classList.add("rec-open");
    $("#recruiter-close").focus();
  } else {
    panel.hidden = true;
    document.body.classList.remove("rec-open");
  }
  const url = new URL(location.href);
  if (open) url.searchParams.set("view", "recruiter"); else url.searchParams.delete("view");
  history.replaceState(null, "", url);
}

// ------------------------------------------------------------------ input
function wireInput() {
  let lock = 0;
  const step = (d: number) => {
    const now = Date.now();
    if (now < lock) return;
    lock = now + (reduceMotion ? 250 : 620);
    goTo(current + d);
  };

  window.addEventListener("wheel", (e) => {
    if (document.body.classList.contains("rec-open")) return;
    const panelBody = $("#panel-body");
    const inPanel = panelBody.contains(e.target as Node) || $("#movelist").contains(e.target as Node);
    if (inPanel) {
      const scrollable = (e.target as HTMLElement).closest("#panel-body, #movelist-items") as HTMLElement | null;
      if (scrollable) {
        const atTop = scrollable.scrollTop <= 0;
        const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;
        if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) return; // let it scroll
      }
    }
    if (Math.abs(e.deltaY) < 18) return;
    e.preventDefault();
    step(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  let touch: { x: number; y: number; t: number } | null = null;
  const scene = $("#scene");
  scene.addEventListener("touchstart", (e) => {
    touch = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
  }, { passive: true });
  scene.addEventListener("touchend", (e) => {
    if (!touch) return;
    const dx = e.changedTouches[0].clientX - touch.x;
    const dy = e.changedTouches[0].clientY - touch.y;
    touch = null;
    const big = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(big) > 40) step(big < 0 ? 1 : -1);
  });

  window.addEventListener("keydown", (e) => {
    if (document.body.classList.contains("rec-open")) {
      if (e.key === "Escape") setRecruiter(false);
      return;
    }
    const tag = (e.target as HTMLElement).tagName;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(tag)) return;
    if (["ArrowDown", "ArrowRight", "PageDown", "j"].includes(e.key)) { e.preventDefault(); step(1); }
    else if (["ArrowUp", "ArrowLeft", "PageUp", "k"].includes(e.key)) { e.preventDefault(); step(-1); }
    else if (e.key === "Home") goTo(0);
    else if (e.key === "End") goTo(STEPS.length - 1);
  });

  document.addEventListener("click", async (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>("[data-goto],[data-goto-section],[data-action]");
    if (!t) return;
    if (t.dataset.goto) goTo(Number(t.dataset.goto));
    else if (t.dataset.gotoSection) gotoSection(t.dataset.gotoSection as SectionId, Number(t.dataset.sub || 0));
    else switch (t.dataset.action) {
      case "next": goTo(current + 1); break;
      case "prev": goTo(current - 1); break;
      case "restart": goTo(0); break;
      case "recruiter": setRecruiter(true); break;
      case "close-recruiter": setRecruiter(false); break;
      case "copy-email":
        try { await navigator.clipboard.writeText(PROFILE.email); t.textContent = "Copied ✓"; }
        catch { t.textContent = PROFILE.email; }
        setTimeout(() => { t.textContent = "Copy"; }, 1600);
        break;
      case "sound": {
        const on = !soundOn();
        setSound(on);
        store.set("sound", on ? "1" : "0");
        renderToggles();
        if (on) playMove();
        break;
      }
      case "theme": {
        const next = document.body.dataset.theme === "classic" ? "neon" : "classic";
        document.body.dataset.theme = next;
        store.set("theme", next);
        renderToggles();
        break;
      }
      case "moves":
        document.body.classList.toggle("moves-open");
        break;
    }
  });

  window.addEventListener("hashchange", () => goTo(indexFromHash(), { updateHash: false }));
}

function renderToggles() {
  $("#sound-btn").innerHTML = soundOn() ? "♪ Sound on" : "♪ Sound off";
  $("#sound-btn").setAttribute("aria-pressed", String(soundOn()));
  $("#theme-btn").textContent = document.body.dataset.theme === "classic" ? "◐ Classic" : "◑ Neon";
}

// ------------------------------------------------------------------ boot
function boot() {
  document.body.dataset.theme = store.get("theme") || "neon";
  if (store.get("sound") === "1") {
    // Browsers only allow audio after a gesture; enable on first interaction.
    const enable = () => { setSound(true); renderToggles(); };
    window.addEventListener("pointerdown", enable, { once: true });
    window.addEventListener("keydown", enable, { once: true });
  }
  $("#section-nav").innerHTML = SECTIONS.map((s) =>
    `<button data-goto-section="${s.id}" title="${s.blurb}"><span class="glyph">${GLYPH[s.piece]}</span>${s.label}</button>`).join("");
  buildBoard();
  wireInput();
  renderToggles();
  goTo(indexFromHash(), { sound: false, updateHash: false });
  if (new URLSearchParams(location.search).get("view") === "recruiter") setRecruiter(true);
  requestAnimationFrame(() => document.body.classList.add("ready"));
}

boot();
