import {
  ABOUT, EDUCATION, EXPERIENCE, HIGHLIGHTS, PROFILE, PROJECTS, SKILLS,
} from "./content";
import { STEPS, type Step } from "./game";

const ICON = {
  github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>`,
  leetcode: `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.48 0a1.37 1.37 0 0 0-.96.44L7.12 6.21l-2.9 3.1A5.22 5.22 0 0 0 3 12.2a5.35 5.35 0 0 0 1.5 4.06l4.33 4.36a5.44 5.44 0 0 0 7.56.03l2.62-2.55a1.37 1.37 0 1 0-1.91-1.96l-2.62 2.55a2.7 2.7 0 0 1-3.72-.02l-4.32-4.36a2.7 2.7 0 0 1-.02-3.73l2.9-3.1 5.4-5.77A1.37 1.37 0 0 0 13.48 0Zm-2.87 13.27a1.37 1.37 0 0 0 0 2.74h9.98a1.37 1.37 0 0 0 0-2.74Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 18v-6M9 15l3 3 3-3"/></svg>`,
  ext: `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>`,
};

const chips = (items: string[]) => `<ul class="chips">${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const ext = (href: string, label: string, cls = "btn ghost") =>
  `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label} ${ICON.ext}</a>`;

function moveNo(index: number) {
  return `Move ${index} · <b>${STEPS[index].san}</b>`;
}

function dots(total: number, active: number, section: string) {
  return `<div class="sub-dots" role="tablist">${Array.from({ length: total }, (_, i) =>
    `<button class="${i === active ? "on" : ""}" data-goto-section="${section}" data-sub="${i}" aria-label="Item ${i + 1}"></button>`).join("")}</div>`;
}

export function renderPanel(index: number): string {
  const step = STEPS[index];
  switch (step.section) {
    case "opening": return opening();
    case "about": return about(index);
    case "experience": return experience(index, step);
    case "projects": return project(index, step);
    case "skills": return skills(index);
    case "highlights": return highlights(index);
    case "education": return education(index, step);
    case "contact": return contact(index);
  }
}

function opening() {
  return `
  <div class="eyebrow mono">${PROFILE.coords} · ${PROFILE.location}</div>
  <h1 class="hero-name">Hi, I'm <span class="grad">${PROFILE.short}</span>.</h1>
  <p class="hero-full">${PROFILE.name}</p>
  <p class="hero-role">${PROFILE.role}</p>
  <p class="hero-tag">“${PROFILE.tagline}”</p>
  <p class="status"><span class="pulse"></span>${PROFILE.status}</p>
  <div class="actions">
    <button class="btn primary" data-action="next">♙ Play 1. e4 · begin the tour</button>
    <button class="btn ghost" data-action="recruiter">Recruiter mode</button>
  </div>
  <button class="link-btn" data-goto-section="contact">Resign → skip to contact</button>
  <p class="hint mono">Scroll, swipe or press ↑ ↓ to play moves · click a glowing piece to jump</p>`;
}

function about(i: number) {
  return `
  <div class="eyebrow mono">${moveNo(i)} · the opening</div>
  <h2>About me</h2>
  <p class="lead">${ABOUT.intro}</p>
  ${ABOUT.body.map((p) => `<p>${p}</p>`).join("")}
  <dl class="facts">${ABOUT.facts.map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join("")}</dl>
  <a class="btn ghost" href="${PROFILE.links.resume}" target="_blank" rel="noopener">${ICON.doc} Résumé (PDF)</a>`;
}

function experience(i: number, step: Step) {
  const job = EXPERIENCE[step.sub];
  return `
  <div class="eyebrow mono">${moveNo(i)} · the rook lift · ${step.sub + 1}/${EXPERIENCE.length}</div>
  <h2>Experience</h2>
  <ol class="mini-timeline">${EXPERIENCE.map((j, k) =>
    `<li class="${k === step.sub ? "on" : k < step.sub ? "done" : ""}"><button data-goto-section="experience" data-sub="${k}">${j.org.replace(/ \(.*\)/, "")}<small>${j.dates}</small></button></li>`).join("")}</ol>
  <article class="card">
    <header><h3>${job.role}</h3><p class="muted">${job.org} · ${job.place}</p><p class="date mono">${job.dates}</p></header>
    <p class="card-summary">${job.summary}</p>
    <ul class="points">${job.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    ${chips(job.tech)}
  </article>`;
}

function project(i: number, step: Step) {
  const p = PROJECTS[step.sub];
  const links = p.links.length
    ? `<div class="actions">${p.links.map((l) => ext(l.href, l.label, l.label === "Live" ? "btn primary" : "btn ghost")).join("")}</div>`
    : `<p class="muted small">Built during an internship. The code isn't public, but I'm happy to walk through it.</p>`;
  return `
  <div class="eyebrow mono">${moveNo(i)} · the knight jumps · ${step.sub + 1}/${PROJECTS.length}</div>
  <h2>Projects</h2>
  ${dots(PROJECTS.length, step.sub, "projects")}
  <article class="card project" style="--accent:${p.accent}">
    <header><p class="context mono">${p.context}</p><h3>${p.name}</h3><p class="muted">${p.tagline}</p></header>
    <p>${p.description}</p>
    ${chips(p.tech)}
    ${links}
  </article>`;
}

function skills(i: number) {
  return `
  <div class="eyebrow mono">${moveNo(i)} · the bishop's long diagonal</div>
  <h2>Skills</h2>
  <div class="skill-groups">${SKILLS.map((g) => `<section><h4>${g.group}</h4>${chips(g.items)}</section>`).join("")}</div>`;
}

function highlights(i: number) {
  return `
  <div class="eyebrow mono">${moveNo(i)} · the queen comes out</div>
  <h2>Highlights</h2>
  <ul class="awards">${HIGHLIGHTS.awards.map((a) =>
    `<li><span class="award-icon">${a.icon}</span><div><b>${a.title}</b><small>${a.detail}</small></div><span class="mono year">${a.year}</span></li>`).join("")}</ul>
  <div class="chess-row">
    <div id="chess-rating" class="rating card"><p class="muted small">Loading live chess rating…</p></div>
    <div class="card puzzle-card">
      <p class="puzzle-title"><b>Your move:</b> White to play, mate in one.</p>
      <div id="puzzle" class="puzzle"></div>
      <p id="puzzle-msg" class="muted small">Click a white piece, then its target square.</p>
    </div>
  </div>
  <h4 class="sub-h">Certifications</h4>
  <ul class="certs">${HIGHLIGHTS.certifications.map((c) => `<li>${c}</li>`).join("")}</ul>`;
}

function education(i: number, step: Step) {
  const promo = step.sub === EDUCATION.length - 1
    ? `<p class="promo mono">Next square: <b>b8 = promotion</b>. That's the Summer 2027 internship. Your team?</p>` : "";
  return `
  <div class="eyebrow mono">${moveNo(i)} · the pawn march · ${step.sub + 1}/${EDUCATION.length}</div>
  <h2>Education</h2>
  <ol class="edu">${EDUCATION.map((e, k) => `
    <li class="${k === step.sub ? "on" : k < step.sub ? "done" : ""}">
      <button data-goto-section="education" data-sub="${k}">
        <b>${e.school}</b><span>${e.degree}</span><small>${e.place}${e.dates ? " · " + e.dates : ""} · ${e.detail}</small>
      </button>
    </li>`).join("")}</ol>
  ${promo}`;
}

function contact(i: number) {
  return `
  <div class="eyebrow mono">${moveNo(i)} · 1-0</div>
  <h2 class="mate">Checkmate. <span class="grad">Let's talk.</span></h2>
  <p class="lead">Recruiting for a Summer 2027 internship, have a project in mind, or want a game of chess? My inbox is open.</p>
  <div class="email-row">
    <a class="btn primary" href="mailto:${PROFILE.email}">${ICON.mail} ${PROFILE.email}</a>
    <button class="btn ghost" data-action="copy-email">Copy</button>
  </div>
  <div class="link-grid">
    <a href="${PROFILE.links.linkedin}" target="_blank" rel="noopener">${ICON.linkedin}<span>LinkedIn</span></a>
    <a href="${PROFILE.links.github}" target="_blank" rel="noopener">${ICON.github}<span>GitHub</span></a>
    <a href="${PROFILE.links.leetcode}" target="_blank" rel="noopener">${ICON.leetcode}<span>LeetCode</span></a>
    <a href="${PROFILE.links.resume}" target="_blank" rel="noopener">${ICON.doc}<span>Résumé</span></a>
  </div>
  <form class="contact-form" id="contact-form">
    <div class="row"><input name="name" placeholder="Your name" required maxlength="80" aria-label="Your name"><input name="email" type="email" placeholder="Your email" required maxlength="120" aria-label="Your email"></div>
    <textarea name="message" placeholder="Your message" rows="4" required maxlength="3000" aria-label="Message"></textarea>
    <button class="btn primary" type="submit">Send message</button>
    <p class="form-msg small muted" id="form-msg" role="status"></p>
  </form>
  <button class="link-btn" data-action="restart">↺ Play again from the start</button>`;
}

// --------------------------------------------------------------------- recruiter mode
export function renderRecruiter(): string {
  return `
  <div class="rec-inner">
    <header class="rec-head">
      <div>
        <h1>${PROFILE.name}</h1>
        <p>${PROFILE.role} · ${PROFILE.location}</p>
        <p class="status"><span class="pulse"></span>${PROFILE.status}</p>
      </div>
      <div class="rec-links">
        <a href="mailto:${PROFILE.email}">${ICON.mail} ${PROFILE.email}</a>
        <a href="${PROFILE.links.linkedin}" target="_blank" rel="noopener">${ICON.linkedin} LinkedIn</a>
        <a href="${PROFILE.links.github}" target="_blank" rel="noopener">${ICON.github} GitHub</a>
        <a href="${PROFILE.links.leetcode}" target="_blank" rel="noopener">${ICON.leetcode} LeetCode</a>
        <a href="${PROFILE.links.resume}" target="_blank" rel="noopener">${ICON.doc} Résumé PDF</a>
      </div>
    </header>
    <section><h2>About</h2><p>${ABOUT.intro}</p>${ABOUT.body.map((p) => `<p>${p}</p>`).join("")}</section>
    <section><h2>Experience</h2>${[...EXPERIENCE].reverse().map((j) => `
      <article><div class="rec-row"><h3>${j.role} · ${j.org}</h3><span class="mono">${j.dates}</span></div>
      <ul>${j.points.map((p) => `<li>${p}</li>`).join("")}</ul><p class="muted small">${j.tech.join(" · ")}</p></article>`).join("")}</section>
    <section><h2>Projects</h2><div class="rec-projects">${PROJECTS.map((p) => `
      <article><h3>${p.name}</h3><p class="muted small">${p.context}</p><p>${p.description}</p>
      <p class="muted small">${p.tech.join(" · ")}</p>
      ${p.links.map((l) => `<a href="${l.href}" target="_blank" rel="noopener">${l.label} ↗</a>`).join(" ")}</article>`).join("")}</div></section>
    <section><h2>Skills</h2>${SKILLS.map((g) => `<p><b>${g.group}:</b> ${g.items.join(", ")}</p>`).join("")}</section>
    <section><h2>Education</h2>${[...EDUCATION].reverse().map((e) => `
      <div class="rec-row"><div><b>${e.degree}</b>, ${e.school}<br><span class="muted small">${e.detail}</span></div><span class="mono">${e.dates}</span></div>`).join("")}</section>
    <section><h2>Awards & certifications</h2><ul>${HIGHLIGHTS.awards.map((a) => `<li>${a.title} (${a.year}) · ${a.detail}</li>`).join("")}
      ${HIGHLIGHTS.certifications.map((c) => `<li>${c}</li>`).join("")}</ul></section>
  </div>`;
}
