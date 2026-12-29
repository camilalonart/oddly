/**
 * Lightweight Web Audio API sound effects (zero external audio files, zero cost).
 * Gentle wooden click, ascending marimba/kalimba chime scaled by rarity, and soft breeze finish.
 */

let audioCtx: AudioContext | null = null;
const MUTE_KEY = 'oddly:muted';

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

export function isSoundMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSoundMuted(muted: boolean): void {
  try {
    localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // Ignore storage issues
  }
}

function playTone(
  freq: number,
  duration: number,
  delay = 0,
  volume = 0.08,
  type: OscillatorType = 'triangle'
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/** Soft tactile wooden block click (ASMR feel). */
export function playWoodClick(): void {
  if (isSoundMuted()) return;
  playTone(210, 0.06, 0, 0.09, 'sine');
  playTone(420, 0.035, 0.005, 0.04, 'triangle');
}

/** Gentle rising kalimba chord scaled by answer rarity tier. */
export function playRarityChime(tier: 'invalid' | 'common' | 'mid' | 'uncommon' | 'rare'): void {
  if (isSoundMuted()) return;
  if (tier === 'invalid') {
    playTone(185, 0.14, 0, 0.07, 'sine');
    playTone(145, 0.18, 0.08, 0.06, 'sine');
    return;
  }
  const notes =
    tier === 'rare'
      ? [523.25, 659.25, 783.99, 1046.5] // C5 E5 G5 C6 sparkle
      : tier === 'uncommon'
        ? [440, 554.37, 659.25] // A4 C#5 E5
        : tier === 'mid'
          ? [392, 493.88] // G4 B4
          : [329.63, 392]; // E4 G4

  notes.forEach((n, i) => playTone(n, 0.28, i * 0.075, 0.075, 'triangle'));
}

/** Warm celebratory arpeggio when reaching the summit. */
export function playSummitFanfare(): void {
  if (isSoundMuted()) return;
  [392, 493.88, 587.33, 783.99, 987.77].forEach((n, i) =>
    playTone(n, 0.36, i * 0.08, 0.07, 'triangle')
  );
}
