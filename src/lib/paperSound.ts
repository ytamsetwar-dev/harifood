"use client";

let sharedAudioCtx: AudioContext | null = null;
let cachedNoiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    sharedAudioCtx = new AudioCtx();
  }
  return sharedAudioCtx;
}

/** Pre-unlock AudioContext inside any user click/pointer gesture */
export function unlockPaperAudio(): void {
  const ctx = getAudioContext();
  if (ctx && ctx.state === "suspended") {
    void ctx.resume().catch(() => undefined);
  }
}

/**
 * Synthesizes a realistic 140ms matte parchment page-turn rustle
 * using pure Web Audio API filtered noise — zero MP3 payload, offline safe.
 */
export function playPaperTurnSound(direction: 1 | -1 = 1): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => undefined);
      return;
    }

    const duration = 0.145;
    const sampleRate = ctx.sampleRate;
    const frameCount = Math.floor(sampleRate * duration);

    if (!cachedNoiseBuffer || cachedNoiseBuffer.length !== frameCount) {
      cachedNoiseBuffer = ctx.createBuffer(1, frameCount, sampleRate);
      const data = cachedNoiseBuffer.getChannelData(0);
      for (let i = 0; i < frameCount; i++) {
        // Gentle parchment envelope shape baked into noise texture
        const t = i / frameCount;
        const env = Math.sin(Math.PI * Math.pow(t, 0.72));
        data[i] = (Math.random() * 2 - 1) * env;
      }
    }

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = cachedNoiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.setValueAtTime(1.4, now);
    if (direction === 1) {
      filter.frequency.setValueAtTime(1550, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + duration);
    } else {
      filter.frequency.setValueAtTime(750, now);
      filter.frequency.exponentialRampToValueAtTime(1650, now + duration);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + duration);
  } catch {
    // Fail silently if audio hardware or autoplay blocks sound
  }
}
