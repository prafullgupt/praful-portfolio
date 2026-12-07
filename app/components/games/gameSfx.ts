// Shared lightweight Web Audio synthesizer for browser games (zero external audio files)

export type GameSfxKind =
  | "click"
  | "hop"
  | "roll"
  | "score"
  | "capture"
  | "win"
  | "fail"
  | "pad0"
  | "pad1"
  | "pad2"
  | "pad3"

const SOUND_STORAGE_KEY = "pg_arcade_sound_enabled"

export function isGameSoundEnabled(): boolean {
  if (typeof window === "undefined") return true
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) !== "false"
  } catch {
    return true
  }
}

export function setGameSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "true" : "false")
  } catch {
    // Ignore storage failures
  }
}

export function playGameSfx(kind: GameSfxKind, forceEnabled?: boolean): void {
  const enabled = forceEnabled !== undefined ? forceEnabled : isGameSoundEnabled()
  if (!enabled || typeof window === "undefined") return

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return

    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    const now = ctx.currentTime
    let duration = 0.12

    if (kind === "click") {
      osc.type = "sine"
      osc.frequency.setValueAtTime(620, now)
      gain.gain.setValueAtTime(0.05, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05)
      duration = 0.06
    } else if (kind === "hop") {
      osc.type = "sine"
      osc.frequency.setValueAtTime(520, now)
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.06)
      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07)
      duration = 0.08
    } else if (kind === "roll") {
      osc.type = "triangle"
      osc.frequency.setValueAtTime(300, now)
      osc.frequency.exponentialRampToValueAtTime(500, now + 0.12)
      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14)
      duration = 0.15
    } else if (kind === "score") {
      osc.type = "triangle"
      osc.frequency.setValueAtTime(587, now)
      osc.frequency.setValueAtTime(880, now + 0.06)
      gain.gain.setValueAtTime(0.07, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14)
      duration = 0.15
    } else if (kind === "capture" || kind === "fail") {
      osc.type = "sawtooth"
      osc.frequency.setValueAtTime(kind === "capture" ? 440 : 280, now)
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.22)
      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24)
      duration = 0.25
    } else if (kind === "win") {
      osc.type = "sine"
      osc.frequency.setValueAtTime(523, now)
      osc.frequency.setValueAtTime(659, now + 0.1)
      osc.frequency.setValueAtTime(784, now + 0.2)
      osc.frequency.setValueAtTime(1046, now + 0.3)
      gain.gain.setValueAtTime(0.09, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45)
      duration = 0.46
    } else {
      // Musical Simon pads: C5, E5, G5, B5
      const freqs: Record<string, number> = {
        pad0: 523.25,
        pad1: 659.25,
        pad2: 783.99,
        pad3: 987.77,
      }
      osc.type = "sine"
      osc.frequency.setValueAtTime(freqs[kind] || 523.25, now)
      gain.gain.setValueAtTime(0.08, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22)
      duration = 0.24
    }

    osc.start(now)
    osc.stop(now + duration)
    setTimeout(() => ctx.close().catch(() => {}), Math.round((duration + 0.1) * 1000))
  } catch {
    // Ignore browser audio autoplay restrictions cleanly
  }
}
