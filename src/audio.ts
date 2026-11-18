// Tiny synthesized sound effects: no audio files to download.
let ctx: AudioContext | null = null;
let enabled = false;

export function setSound(on: boolean) {
  enabled = on;
  if (on && !ctx) {
    try {
      ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    } catch {
      enabled = false;
    }
  }
  ctx?.resume?.();
}

export const soundOn = () => enabled;

/** A wooden "thock", like a piece set down on the board. */
export function playMove(heavy = false) {
  if (!enabled || !ctx) return;
  const t = ctx.currentTime;
  const len = 0.09;
  const buffer = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 4);
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = heavy ? 700 : 1100;
  band.Q.value = 1.4;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(heavy ? 0.9 : 0.6, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + len);
  noise.connect(band).connect(gain).connect(ctx.destination);
  noise.start(t);

  const body = ctx.createOscillator();
  body.frequency.setValueAtTime(heavy ? 150 : 220, t);
  body.frequency.exponentialRampToValueAtTime(70, t + 0.08);
  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.25, t);
  bodyGain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
  body.connect(bodyGain).connect(ctx.destination);
  body.start(t);
  body.stop(t + 0.12);
}

/** Capture + a small rising chime for checkmate. */
export function playMate() {
  if (!enabled || !ctx) return;
  playMove(true);
  const t = ctx.currentTime + 0.12;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    const o = ctx!.createOscillator();
    const g = ctx!.createGain();
    o.type = "triangle";
    o.frequency.value = f;
    g.gain.setValueAtTime(0, t + i * 0.09);
    g.gain.linearRampToValueAtTime(0.12, t + i * 0.09 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + i * 0.09 + 0.5);
    o.connect(g).connect(ctx!.destination);
    o.start(t + i * 0.09);
    o.stop(t + i * 0.09 + 0.55);
  });
}
