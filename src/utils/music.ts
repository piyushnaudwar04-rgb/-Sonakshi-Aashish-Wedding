export interface MusicController {
  start: () => boolean;
  toggle: () => boolean;
  destroy: () => void;
}

export function createMusicController(src: string, volume: number): MusicController {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let timer: ReturnType<typeof setInterval> | null = null;
  let audio: HTMLAudioElement | null = null;
  let on = false;
  let started = false;
  const seq = [1.5, 2, 2, 1];
  let step = 0;
  const base = 146.83;

  function pluck(freq: number) {
    if (!ctx || !master) return;
    const t = ctx.currentTime;
    const layers: Array<[number, OscillatorType, number]> = [
      [freq, 'triangle', 0.22],
      [freq * 2, 'sine', 0.08],
      [freq * 3.01, 'sine', 0.03],
    ];
    for (const [f, type, amp] of layers) {
      const os = ctx.createOscillator();
      const g = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      os.type = type;
      os.frequency.value = f;
      os.detune.value = (Math.random() - 0.5) * 6;
      lp.type = 'lowpass';
      lp.frequency.value = 1600;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 4.2);
      os.connect(lp);
      lp.connect(g);
      g.connect(master);
      os.start(t);
      os.stop(t + 4.4);
    }
  }

  function synthStart(): boolean {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 3);
    const pad = ctx.createGain();
    pad.gain.value = 0.035;
    pad.connect(master);
    for (const f of [base, base * 1.5, base * 2]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      o.connect(pad);
      o.start();
    }
    const beat = () => {
      pluck(base * seq[step % 4]);
      step += 1;
    };
    beat();
    timer = setInterval(beat, 1750);
    return true;
  }

  function applyState() {
    if (audio) {
      audio.muted = !on;
      if (on) {
        audio.play().catch(() => {});
      }
    } else if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(on ? volume : 0, ctx.currentTime + 0.6);
      if (on && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
    }
  }

  return {
    start() {
      if (started) return on;
      started = true;
      on = true;
      try {
        if (src) {
          audio = new Audio(src);
          audio.loop = true;
          audio.volume = volume;
          audio.play().catch(() => {});
        } else if (!synthStart()) {
          on = false;
        }
      } catch {
        on = false;
      }
      return on;
    },
    toggle() {
      if (!started) {
        return this.start();
      }
      on = !on;
      applyState();
      return on;
    },
    destroy() {
      if (timer) clearInterval(timer);
      timer = null;
      if (audio) {
        audio.pause();
        audio = null;
      }
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
      }
      master = null;
      started = false;
      on = false;
    },
  };
}
