/**
 * Motor de sonido de la web (Web Audio API, sin archivos de audio).
 * Todos los sonidos se sintetizan al vuelo: ligeros, nítidos y "satisfactorios".
 *
 * - Activado por defecto (se puede silenciar con el botón de altavoz; se guarda en localStorage).
 * - Los navegadores no dejan sonar nada antes del primer gesto: el primer toque/clic/tecla
 *   desbloquea el audio y suena la intro.
 * - El AudioContext se crea dentro de un gesto del usuario (requisito de Safari/Chrome).
 */

type SfxName =
  | 'tick'
  | 'pop'
  | 'whoosh'
  | 'chime'
  | 'intro'
  | 'impact'
  | 'toggleOn'
  | 'toggleOff'
  | 'open'
  | 'close'
  | 'swipe';

const STORAGE_KEY = 'solarez-sound';
const listeners = new Set<(on: boolean) => void>();

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let fxSend: GainNode | null = null;
let noiseBuffer: AudioBuffer | null = null;
let enabled = readPref();
let lastTick = 0;
let lastIntro = 0;

function readPref(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

function ensureContext(): AudioContext | null {
  if (ctx) {
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  }
  const AC: typeof AudioContext | undefined =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();

  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 4;
  master = ctx.createGain();
  master.gain.value = 0.55;
  master.connect(comp).connect(ctx.destination);

  // "Reverb" ligera con dos retardos realimentados (brillo y espacio)
  fxSend = ctx.createGain();
  fxSend.gain.value = 0.28;
  const mk = (time: number, fb: number) => {
    const d = ctx!.createDelay(1);
    d.delayTime.value = time;
    const g = ctx!.createGain();
    g.gain.value = fb;
    const lp = ctx!.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3200;
    fxSend!.connect(d);
    d.connect(lp).connect(g).connect(d);
    lp.connect(master!);
  };
  mk(0.13, 0.42);
  mk(0.21, 0.35);

  noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return ctx;
}

// ---------- Bloques básicos ----------
function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function tone(freq: number, t: number, opts: { type?: OscillatorType; peak?: number; attack?: number; decay?: number; to?: number; send?: number } = {}) {
  const c = ctx!;
  const o = c.createOscillator();
  o.type = opts.type ?? 'sine';
  o.frequency.setValueAtTime(freq, t);
  if (opts.to) o.frequency.exponentialRampToValueAtTime(opts.to, t + (opts.attack ?? 0.005) + (opts.decay ?? 0.1) * 0.6);
  const g = c.createGain();
  env(g, t, opts.peak ?? 0.2, opts.attack ?? 0.005, opts.decay ?? 0.12);
  o.connect(g).connect(master!);
  if (opts.send) {
    const s = c.createGain();
    s.gain.value = opts.send;
    g.connect(s).connect(fxSend!);
  }
  o.start(t);
  o.stop(t + (opts.attack ?? 0.005) + (opts.decay ?? 0.12) + 0.05);
}

function noise(t: number, opts: { from: number; to: number; dur: number; peak: number; q?: number; type?: BiquadFilterType; send?: number }) {
  const c = ctx!;
  const src = c.createBufferSource();
  src.buffer = noiseBuffer;
  const f = c.createBiquadFilter();
  f.type = opts.type ?? 'bandpass';
  f.Q.value = opts.q ?? 1.2;
  f.frequency.setValueAtTime(opts.from, t);
  f.frequency.exponentialRampToValueAtTime(opts.to, t + opts.dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(opts.peak, t + opts.dur * 0.45);
  g.gain.exponentialRampToValueAtTime(0.0001, t + opts.dur);
  src.connect(f).connect(g).connect(master!);
  if (opts.send) {
    const s = c.createGain();
    s.gain.value = opts.send;
    g.connect(s).connect(fxSend!);
  }
  src.start(t);
  src.stop(t + opts.dur + 0.05);
}

// ---------- Sonidos ----------
const SOUNDS: Record<SfxName, (t: number, v?: number) => void> = {
  // Clic finísimo al pasar el ratón
  tick: (t) => tone(2600, t, { type: 'triangle', peak: 0.035, attack: 0.002, decay: 0.03 }),

  // "Pop" de burbuja: el clic satisfactorio de todos los botones
  pop: (t) => {
    tone(420, t, { type: 'sine', peak: 0.32, attack: 0.004, decay: 0.11, to: 880, send: 0.25 });
    tone(1800, t, { type: 'triangle', peak: 0.05, attack: 0.001, decay: 0.025 });
    noise(t, { from: 4000, to: 7000, dur: 0.03, peak: 0.05, type: 'highpass' });
  },

  // Barrido de aire (cambiar de vídeo, abrir menú)
  whoosh: (t) => noise(t, { from: 280, to: 3600, dur: 0.5, peak: 0.22, q: 0.9, send: 0.4 }),
  swipe: (t) => noise(t, { from: 1600, to: 500, dur: 0.28, peak: 0.16, q: 1.4, send: 0.2 }),

  // Arpegio luminoso (formulario enviado, éxito)
  chime: (t) => {
    [1046.5, 1318.5, 1568, 2093].forEach((f, i) =>
      tone(f, t + i * 0.07, { type: 'sine', peak: 0.12, attack: 0.004, decay: 0.7, send: 0.6 })
    );
  },

  // Entrada a la web: subida de aire + acorde "amanecer" + golpe grave
  intro: (t) => {
    noise(t, { from: 180, to: 5200, dur: 1.5, peak: 0.2, q: 0.8, send: 0.5 });
    tone(55, t, { type: 'sine', peak: 0.28, attack: 1.2, decay: 1.4 });
    [440, 554.4, 659.3, 987.8].forEach((f, i) =>
      tone(f, t + 1.15 + i * 0.05, { type: 'triangle', peak: 0.07, attack: 0.03, decay: 2.2, send: 0.8 })
    );
    tone(70, t + 1.15, { type: 'sine', peak: 0.45, attack: 0.005, decay: 0.6, to: 38 });
    noise(t + 1.15, { from: 900, to: 120, dur: 0.6, peak: 0.12, type: 'lowpass' });
  },

  // Golpe cinematográfico (aparecen las cifras grandes)
  impact: (t) => {
    tone(80, t, { type: 'sine', peak: 0.35, attack: 0.004, decay: 0.45, to: 40 });
    noise(t, { from: 2400, to: 200, dur: 0.35, peak: 0.08, type: 'lowpass', send: 0.3 });
    tone(1318.5, t + 0.02, { type: 'sine', peak: 0.04, attack: 0.01, decay: 0.8, send: 0.7 });
  },

  toggleOn: (t) => {
    tone(660, t, { type: 'sine', peak: 0.18, attack: 0.004, decay: 0.1 });
    tone(990, t + 0.07, { type: 'sine', peak: 0.18, attack: 0.004, decay: 0.16, send: 0.4 });
  },
  toggleOff: (t) => {
    tone(880, t, { type: 'sine', peak: 0.15, attack: 0.004, decay: 0.08 });
    tone(587, t + 0.06, { type: 'sine', peak: 0.15, attack: 0.004, decay: 0.14 });
  },

  // Acordeón / modal
  open: (t) => {
    tone(300, t, { type: 'sine', peak: 0.2, attack: 0.004, decay: 0.12, to: 520 });
    noise(t, { from: 600, to: 2400, dur: 0.18, peak: 0.06, send: 0.2 });
  },
  close: (t) => {
    tone(520, t, { type: 'sine', peak: 0.18, attack: 0.004, decay: 0.12, to: 280 });
  },
};

// ---------- API pública ----------
export const sfx = {
  isEnabled: () => enabled,

  /** Activar/desactivar. Llamar dentro de un gesto del usuario para poder crear el audio. */
  setEnabled(on: boolean, withFeedback = true) {
    enabled = on;
    try {
      localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off');
    } catch {
      /* sin almacenamiento */
    }
    if (on) ensureContext();
    if (withFeedback) {
      if (on) sfx.play('toggleOn', undefined, true);
    }
    listeners.forEach((l) => l(on));
  },

  /** true cuando el audio ya está desbloqueado (hubo un gesto del usuario). */
  ready: () => !!ctx && ctx.state === 'running',

  play(name: SfxName, value?: number, force = false) {
    if (!enabled && !force) return;
    if (name === 'intro') {
      const now = performance.now();
      if (now - lastIntro < 2500) return; // nunca dos intros seguidas
      lastIntro = now;
    }
    const c = ensureContext();
    if (!c || !master) return;
    if (name === 'tick') {
      const now = performance.now();
      if (now - lastTick < 55) return;
      lastTick = now;
    }
    try {
      SOUNDS[name](c.currentTime + 0.005, value);
    } catch {
      /* nunca romper la UI por un sonido */
    }
  },

  /** Tono del slider: la nota sube con el valor (0..1). */
  slider(p: number) {
    if (!enabled) return;
    const c = ensureContext();
    if (!c) return;
    const now = performance.now();
    if (now - lastTick < 35) return;
    lastTick = now;
    tone(500 + p * 1400, c.currentTime + 0.003, { type: 'triangle', peak: 0.06, attack: 0.002, decay: 0.04 });
  },

  subscribe(fn: (on: boolean) => void) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
};

/**
 * Sonidos automáticos para toda la página:
 * - "pop" al tocar cualquier botón o enlace (o el sonido de data-sfx)
 * - "tick" al pasar el ratón por elementos interactivos (solo ratón)
 * - notas en los sliders
 */
export function installGlobalSfx() {
  const interactive = 'a, button, [role="button"], summary, label, select';
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  let lastHover: Element | null = null;

  // Primer gesto: desbloquear el audio y sonar la intro (una sola vez)
  let unlocked = false;
  const unlock = (e: Event) => {
    if (unlocked) return;
    unlocked = true;
    ['pointerdown', 'keydown', 'touchend'].forEach((n) => document.removeEventListener(n, unlock, true));
    if (!enabled) return;
    ensureContext();
    sfx.play('intro');
    if (e.type === 'pointerdown') skipNextPop = true;
  };
  let skipNextPop = false;
  ['pointerdown', 'keydown', 'touchend'].forEach((n) => document.addEventListener(n, unlock, true));

  const onDown = (e: PointerEvent) => {
    if (skipNextPop) {
      skipNextPop = false;
      return;
    }
    const el = (e.target as Element | null)?.closest?.(interactive);
    if (!el || el.closest('[data-sfx-off]')) return;
    const name = (el.getAttribute('data-sfx') as SfxName | null) ?? 'pop';
    sfx.play(name);
  };
  const onOver = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const el = (e.target as Element | null)?.closest?.(interactive) ?? null;
    if (el && el !== lastHover && !el.closest('[data-sfx-off]')) sfx.play('tick');
    lastHover = el;
  };
  const onInput = (e: Event) => {
    const t = e.target as HTMLInputElement;
    if (t?.type !== 'range') return;
    const min = Number(t.min || 0), max = Number(t.max || 100);
    sfx.slider((Number(t.value) - min) / (max - min || 1));
  };

  document.addEventListener('pointerdown', onDown, true);
  if (fine) document.addEventListener('pointerover', onOver, true);
  document.addEventListener('input', onInput, true);
  return () => {
    document.removeEventListener('pointerdown', onDown, true);
    document.removeEventListener('pointerover', onOver, true);
    document.removeEventListener('input', onInput, true);
    ['pointerdown', 'keydown', 'touchend'].forEach((n) => document.removeEventListener(n, unlock, true));
  };
}
