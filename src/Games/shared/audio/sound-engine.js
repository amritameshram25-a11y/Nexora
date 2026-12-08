// Original synthesized effects. No third-party recordings are bundled.
export const SOUND_CUES = {
  "candy-spin": [
    [392, 784, 0.25, "sine", 0],
    [523, 1046, 0.3, "triangle", 0.08],
  ],
  "candy-pop": [
    [880, 1760, 0.12, "sine", 0],
    [1175, 2349, 0.17, "sine", 0.09],
  ],
  "candy-win": [
    [784, 784, 0.2, "sine", 0],
    [988, 988, 0.22, "sine", 0.12],
    [1175, 1175, 0.25, "sine", 0.24],
    [1568, 2093, 0.45, "triangle", 0.36],
  ],
  "candy-music": [
    [392, 392, 0.3, "sine", 0],
    [494, 494, 0.3, "sine", 0.5],
    [587, 587, 0.3, "sine", 1],
    [784, 784, 0.5, "sine", 1.5],
  ],
  "money-spin": [
    [110, 330, 0.25, "triangle", 0],
    [440, 220, 0.09, "sine", 0.18],
  ],
  "money-collect": [
    [1568, 2093, 0.15, "sine", 0],
    [2093, 2637, 0.15, "sine", 0.12],
    [2637, 3136, 0.2, "sine", 0.24],
  ],
  "money-win": [
    [261, 261, 0.18, "triangle", 0],
    [330, 330, 0.18, "triangle", 0.15],
    [392, 392, 0.18, "triangle", 0.3],
    [523, 784, 0.6, "sine", 0.45],
  ],
  "money-music": [
    [130.81, 130.81, 0.4, "sine", 0],
    [164.81, 164.81, 0.3, "triangle", 0.6],
    [196, 196, 0.4, "sine", 1.2],
    [261.63, 261.63, 0.35, "sine", 1.8],
  ],
  "mummy-awaken": [
    [55, 73.42, 2.8, "sine", 0],
    [110, 146.83, 2.4, "triangle", 0.2],
    [293.66, 311.13, 0.5, "sine", 0.7],
    [311.13, 440, 0.6, "sine", 1.3],
    [440, 587.33, 0.8, "sine", 1.9],
    [1760, 880, 0.7, "sine", 2.3],
  ],
  "mummy-ambience": [
    [73.42, 73.42, 3.2, "sine", 0],
    [146.83, 146.83, 2.8, "sine", 0.4],
    [293.66, 311.13, 1.1, "triangle", 1.1],
    [440, 440, 1.3, "sine", 2.5],
    [311.13, 293.66, 1.2, "sine", 3.9],
  ],
  "slot-spin": [
    [170, 760, 0.32, "triangle", 0],
    [220, 480, 0.22, "sine", 0.12],
  ],
  "slot-stop": [[440, 230, 0.09, "triangle", 0]],
  "slot-cascade": [
    [660, 880, 0.1, "sine", 0],
    [880, 1175, 0.18, "sine", 0.1],
  ],
  "slot-coin": [
    [1318, 1568, 0.12, "sine", 0],
    [1568, 2093, 0.18, "sine", 0.12],
  ],
  "slot-win": [
    [523, 523, 0.2, "triangle", 0],
    [659, 659, 0.2, "sine", 0.1],
    [784, 784, 0.2, "sine", 0.2],
    [1046, 1568, 0.4, "sine", 0.3],
  ],
  "slot-bonus": [
    [392, 523, 0.22, "triangle", 0],
    [659, 784, 0.22, "sine", 0.2],
    [1046, 1318, 0.4, "sine", 0.4],
  ],
  "slot-music": [
    [130.81, 130.81, 0.5, "sine", 0],
    [196, 196, 0.4, "sine", 0.6],
    [261.63, 261.63, 0.4, "sine", 1.2],
    [196, 196, 0.45, "sine", 1.8],
  ],
  click: [[540, 410, 0.045, "sine", 0]],
  bet: [
    [330, 440, 0.09, "triangle", 0],
    [660, 660, 0.09, "sine", 0.07],
  ],
  flip: [[940, 180, 0.35, "triangle", 0]],
  roll: [[140, 650, 0.16, "triangle", 0]],
  reveal: [[520, 880, 0.13, "sine", 0]],
  step: [[220, 380, 0.09, "triangle", 0]],
  goal: [
    [180, 45, 0.15, "triangle", 0],
    [660, 880, 0.2, "sine", 0.17],
    [1046, 1320, 0.3, "sine", 0.3],
  ],
  save: [
    [180, 45, 0.15, "triangle", 0],
    [220, 100, 0.3, "triangle", 0.17],
  ],
  kick: [[180, 45, 0.15, "triangle", 0]],
  launch: [[100, 800, 0.6, "sawtooth", 0]],
  crash: [[170, 30, 0.65, "sawtooth", 0]],
  lose: [
    [310, 180, 0.18, "triangle", 0],
    [180, 90, 0.25, "triangle", 0.15],
  ],
  win: [
    [523, 523, 0.15, "sine", 0],
    [659, 659, 0.15, "sine", 0.1],
    [784, 1046, 0.3, "sine", 0.2],
  ],
  cashout: [
    [660, 880, 0.16, "triangle", 0],
    [1046, 1320, 0.3, "sine", 0.12],
  ],
};
const STORAGE_KEY = "nexora.sound.v1";

export function createSoundEngine({
  createContext,
  storage,
  isVisible = () => true,
} = {}) {
  let context,
    unlocked = false,
    disposed = false;
  let settings = { enabled: true, volume: 0.3 };
  const voices = new Set(),
    listeners = new Set();
  try {
    const saved = JSON.parse(storage?.getItem(STORAGE_KEY) || "null");
    if (
      saved &&
      typeof saved.enabled === "boolean" &&
      Number.isFinite(saved.volume)
    ) {
      settings = {
        enabled: saved.enabled,
        volume: Math.min(1, Math.max(0, saved.volume)),
      };
    }
  } catch {
    /* Storage is optional. */
  }
  const notify = () => {
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* Optional. */
    }
    listeners.forEach((listener) => listener());
  };
  function stopAll() {
    for (const voice of voices) {
      try {
        voice.osc.stop();
      } catch {
        /* Already ended. */
      }
      voice.osc.disconnect();
      voice.gain.disconnect();
    }
    voices.clear();
  }
  function unlock() {
    if (disposed) return;
    try {
      context ||= createContext?.();
      unlocked = Boolean(context);
      if (context?.state === "suspended") context.resume().catch(() => {});
    } catch {
      unlocked = false;
    }
  }
  function play(cue) {
    if (
      !unlocked ||
      disposed ||
      !settings.enabled ||
      !settings.volume ||
      !isVisible() ||
      context?.state !== "running"
    )
      return false;
    const notes = SOUND_CUES[cue];
    if (!notes || voices.size + notes.length > 24) return false;
    for (const [from, to, duration, type, delay] of notes) {
      const osc = context.createOscillator(),
        gain = context.createGain();
      const voice = { osc, gain };
      voices.add(voice);
      const start = context.currentTime + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(from, start);
      osc.frequency.exponentialRampToValueAtTime(to, start + duration);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(
        settings.volume * (type === "sawtooth" ? 0.035 : 0.14),
        start + 0.008,
      );
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(context.destination);
      osc.onended = () => {
        voices.delete(voice);
        osc.disconnect();
        gain.disconnect();
      };
      osc.start(start);
      osc.stop(start + duration + 0.02);
    }
    return true;
  }
  return {
    unlock,
    play,
    stopAll,
    getSnapshot: () => settings,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    configure(patch) {
      const volume = Number.isFinite(patch.volume)
        ? Math.max(0, Math.min(1, patch.volume))
        : settings.volume;
      settings = {
        enabled:
          typeof patch.enabled === "boolean" ? patch.enabled : settings.enabled,
        volume,
      };
      stopAll();
      notify();
    },
    suspend() {
      stopAll();
      context?.suspend()?.catch(() => {});
    },
    dispose() {
      disposed = true;
      stopAll();
      context?.close()?.catch(() => {});
      listeners.clear();
    },
  };
}
let localStorageSafe;
try {
  localStorageSafe = globalThis.localStorage;
} catch {
  /* Restricted browser. */
}
export const gameSound = createSoundEngine({
  storage: localStorageSafe,
  createContext: () => {
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
    return Context ? new Context() : undefined;
  },
  isVisible: () =>
    typeof document === "undefined" || document.visibilityState !== "hidden",
});
