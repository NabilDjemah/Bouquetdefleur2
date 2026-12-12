import { rng } from './flora';

const MODES = {
  liyue: { root: 50, scale: [0, 2, 4, 7, 9], bpm: 60, voice: 'pluck', meter: 4, rest: .3, seed: 11, pad: [-12, -5, 12], shimmer: 0 },
  mondstadt: { root: 55, scale: [0, 2, 4, 5, 7, 9, 11], bpm: 96, voice: 'pluck', meter: 3, rest: .22, seed: 23, pad: [-12, -5, 7], shimmer: 0 },
  inazuma: { root: 52, scale: [0, 2, 3, 7, 8], bpm: 56, voice: 'koto', meter: 4, rest: .38, seed: 37, pad: [-12, -7, 12], shimmer: 0 },
  snezhnaya: { root: 45, scale: [0, 2, 3, 5, 7, 8, 10], bpm: 52, voice: 'bell', meter: 4, rest: .34, seed: 41, pad: [-12, -5, 7, 19], shimmer: 1 },
};

const hz = n => 440 * 2 ** ((n - 69) / 12);
const KEY = 'teyvat-sound';
const listeners = new Set();
let ctx, master, bus, reverbSend, pad, timer, nextTime = 0, step = 0, region = 'liyue';
let enabled = typeof localStorage === 'undefined' || localStorage.getItem(KEY) !== 'off';
let state = { enabled, running: false, supported: typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext) };

function emit() {
  const next = { enabled, running: !!ctx && ctx.state === 'running' && enabled, supported: state.supported };
  if (next.enabled !== state.enabled || next.running !== state.running) { state = next; listeners.forEach(fn => fn()); }
}

function impulse(seconds) {
  const rate = ctx.sampleRate, len = rate * seconds, buf = ctx.createBuffer(2, len, rate), R = rng(5);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  return buf;
}

function build() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  ctx = new Ctx();
  master = ctx.createGain(); master.gain.value = 0;
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -20; comp.ratio.value = 4;
  master.connect(comp).connect(ctx.destination);
  bus = ctx.createGain(); bus.connect(master);
  const verb = ctx.createConvolver(); verb.buffer = impulse(3.4);
  reverbSend = ctx.createGain(); reverbSend.gain.value = .55;
  const wet = ctx.createGain(); wet.gain.value = .8;
  reverbSend.connect(verb).connect(wet).connect(master);
  const echo = ctx.createDelay(1.5); echo.delayTime.value = .62;
  const fb = ctx.createGain(); fb.gain.value = .34;
  const echoOut = ctx.createGain(); echoOut.gain.value = .28;
  bus.connect(echo); echo.connect(fb).connect(echo); echo.connect(echoOut).connect(reverbSend);
  bus.connect(reverbSend);
  ctx.onstatechange = emit;
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend(); else if (enabled) ctx.resume();
  });
}

function startPad(mode) {
  const out = ctx.createGain(), lp = ctx.createBiquadFilter(), t = ctx.currentTime;
  lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = .4;
  out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(.07, t + 4);
  lp.connect(out); out.connect(bus);
  const oscs = mode.pad.map((off, i) => {
    const o = ctx.createOscillator(); o.type = i % 2 ? 'triangle' : 'sine';
    o.frequency.value = hz(mode.root + off); o.detune.value = (i - 1.5) * 5;
    const g = ctx.createGain(); g.gain.value = off > 12 ? .35 : 1;
    o.connect(g).connect(lp); o.start(t); return o;
  });
  const lfo = ctx.createOscillator(), lg = ctx.createGain();
  lfo.frequency.value = .09; lg.gain.value = 260; lfo.connect(lg).connect(lp.frequency); lfo.start(t);
  let shimmer;
  if (mode.shimmer) {
    shimmer = ctx.createOscillator(); const sg = ctx.createGain(), tr = ctx.createOscillator(), trg = ctx.createGain();
    shimmer.type = 'sine'; shimmer.frequency.value = hz(mode.root + 36); sg.gain.value = .0; trg.gain.value = .012; tr.frequency.value = .21;
    tr.connect(trg).connect(sg.gain); sg.gain.value = .014; shimmer.connect(sg).connect(out); shimmer.start(t); tr.start(t); oscs.push(tr);
  }
  return { out, nodes: [...oscs, lfo, ...(shimmer ? [shimmer] : [])] };
}

function swapPad() {
  if (!ctx) return;
  const old = pad, t = ctx.currentTime;
  pad = startPad(MODES[region]);
  if (old) {
    old.out.gain.cancelScheduledValues(t); old.out.gain.setValueAtTime(old.out.gain.value, t); old.out.gain.linearRampToValueAtTime(0, t + 3);
    setTimeout(() => old.nodes.forEach(n => { try { n.stop(); } catch {} }), 3400);
  }
}

function note(n, t, vel, voice) {
  const out = ctx.createGain(), f = hz(n), end = t + (voice === 'bell' ? 4.2 : voice === 'koto' ? 1.8 : 2.2);
  out.gain.setValueAtTime(.0001, t); out.gain.exponentialRampToValueAtTime(vel, t + .006); out.gain.exponentialRampToValueAtTime(.0001, end);
  const parts = voice === 'bell' ? [[1, 'sine', 1], [2.76, 'sine', .32], [5.4, 'sine', .12], [.5, 'sine', .4]]
    : voice === 'koto' ? [[1, 'sawtooth', .55], [2, 'triangle', .2]] : [[1, 'triangle', 1], [2, 'sine', .3], [3, 'sine', .08]];
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
  lp.frequency.setValueAtTime(voice === 'koto' ? 4200 : 3200, t); lp.frequency.exponentialRampToValueAtTime(voice === 'koto' ? 700 : 1400, t + (voice === 'bell' ? 3 : 1.2));
  parts.forEach(([m, type, g]) => {
    const o = ctx.createOscillator(), og = ctx.createGain(); o.type = type; og.gain.value = g;
    o.frequency.setValueAtTime(f * m * (voice === 'koto' ? 1.012 : 1), t);
    if (voice === 'koto') o.frequency.exponentialRampToValueAtTime(f * m, t + .05);
    o.connect(og).connect(lp); o.start(t); o.stop(end + .1);
    o.onended = () => { o.disconnect(); og.disconnect(); };
  });
  lp.connect(out); out.connect(bus);
  setTimeout(() => { try { lp.disconnect(); out.disconnect(); } catch {} }, (end - ctx.currentTime + .4) * 1000);
}

function beat(i, t) {
  const m = MODES[region], R = rng(m.seed + i * 7919), n = m.scale.length, bar = i % m.meter === 0;
  let idx = Math.floor(n * 1.2 + Math.sin(i * .21 + m.seed) * (n * .8) + (R() - .5) * 2.4);
  idx = Math.max(0, Math.min(n * 2 - 1, idx));
  const pitch = k => m.root + 12 + m.scale[k % n] + 12 * Math.floor(k / n);
  const bassDeg = [0, 0, n > 5 ? 3 : 2, 0][Math.floor(i / m.meter) % 4];
  if (bar) note(m.root - 12 + m.scale[bassDeg], t, .16, m.voice === 'bell' ? 'pluck' : m.voice);
  if (R() > m.rest) note(pitch(idx), t + (R() < .25 ? .08 : 0), bar ? .15 : .1, m.voice);
  if (m.meter === 3 && !bar && R() > .5) note(pitch(Math.max(0, idx - 2)), t + .5 * 60 / m.bpm, .06, m.voice);
  if (R() > .86) note(pitch(Math.min(n * 2 - 1, idx + 2)) + 12, t + .5 * 60 / m.bpm, .07, m.voice);
}

function schedule() {
  if (!ctx || ctx.state !== 'running') return;
  if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + .1;
  while (nextTime < ctx.currentTime + .7) { beat(step++, nextTime); nextTime += 60 / MODES[region].bpm; }
}

function begin() {
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(.55, t + 2.5);
  if (timer) return;
  pad = startPad(MODES[region]);
  nextTime = t + .3;
  timer = setInterval(schedule, 120);
}

export const music = {
  getState: () => state,
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  setRegion(id) { if (!MODES[id] || id === region) return; region = id; step = 0; swapPad(); },
  async start() {
    if (!state.supported || !enabled) return;
    try {
      if (!ctx) build();
      if (ctx.state !== 'running') await ctx.resume();
      if (ctx.state === 'running') begin();
    } catch { state = { ...state, supported: false }; listeners.forEach(fn => fn()); }
    emit();
  },
  async toggle() {
    enabled = !enabled;
    try { localStorage.setItem(KEY, enabled ? 'on' : 'off'); } catch {}
    if (enabled) { await this.start(); }
    else if (ctx) {
      const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(master.gain.value, t); master.gain.linearRampToValueAtTime(0, t + .8);
    }
    emit();
  },
};
