"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";

interface AudioContextType {
  isMuted: boolean;
  toggleAudio: () => void;
  playClick: () => void;
  playHover: () => void;
  playLaser: () => void;
  playWarp: () => void;
  playSuccess: () => void;
}

const AudioContext = createContext<AudioContextType>({
  isMuted: true,
  toggleAudio: () => {},
  playClick: () => {},
  playHover: () => {},
  playLaser: () => {},
  playWarp: () => {},
  playSuccess: () => {},
});

// Note frequency helper table for a warm ambient piano piece (A minor -> F -> C -> G)
const N = {
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
};

interface PianoStep {
  bass?: number;
  arp: number;
  melody?: number;
  vel?: number;
}

// 4-bar emotional, peaceful piano loop (8 steps per bar, 32 steps total)
// Style: calm felt piano arpeggios + tender right-hand melody
const PIANO_SCORE: PianoStep[] = [
  // Bar 1: Am
  { bass: N.A2, arp: N.E3, melody: N.E4, vel: 0.9 },
  { arp: N.A3, vel: 0.6 },
  { arp: N.C4, vel: 0.68 },
  { arp: N.A3, vel: 0.55 },
  { arp: N.E3, melody: N.C4, vel: 0.8 },
  { arp: N.A3, vel: 0.58 },
  { arp: N.C4, melody: N.D4, vel: 0.78 },
  { arp: N.E4, vel: 0.62 },

  // Bar 2: Fmaj7
  { bass: N.F2, arp: N.C3, melody: N.A4, vel: 0.88 },
  { arp: N.F3, vel: 0.58 },
  { arp: N.A3, melody: N.G4, vel: 0.78 },
  { arp: N.F3, vel: 0.55 },
  { arp: N.C3, melody: N.F4, vel: 0.82 },
  { arp: N.F3, vel: 0.58 },
  { arp: N.A3, melody: N.E4, vel: 0.76 },
  { arp: N.C4, vel: 0.6 },

  // Bar 3: C
  { bass: N.C3, arp: N.G3, melody: N.G4, vel: 0.9 },
  { arp: N.C4, vel: 0.6 },
  { arp: N.E4, vel: 0.65 },
  { arp: N.C4, vel: 0.55 },
  { arp: N.G3, melody: N.E4, vel: 0.8 },
  { arp: N.C4, vel: 0.58 },
  { arp: N.E4, melody: N.D4, vel: 0.76 },
  { arp: N.C4, vel: 0.58 },

  // Bar 4: G
  { bass: N.G2, arp: N.D3, melody: N.D4, vel: 0.86 },
  { arp: N.G3, vel: 0.58 },
  { arp: N.B3, vel: 0.62 },
  { arp: N.G3, vel: 0.55 },
  { arp: N.D3, melody: N.B3, vel: 0.76 },
  { arp: N.G3, vel: 0.58 },
  { arp: N.B3, melody: N.C4, vel: 0.78 },
  { arp: N.D4, vel: 0.62 },
];

// Create a soft stereo room reverb impulse response (gives the piano natural hall warmth)
function createReverbImpulse(ctx: AudioContext, duration = 2.4, decay = 2.8): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      // Softly filtered room noise tail
      channelData[i] = (Math.random() * 2 - 1) * env;
    }
  }
  return impulse;
}

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const dryGainRef = useRef<GainNode | null>(null);
  const reverbRef = useRef<ConvolverNode | null>(null);
  const wetGainRef = useRef<GainNode | null>(null);
  const stepTimerRef = useRef<number | null>(null);
  const stepIndexRef = useRef(0);
  const isPlayingRef = useRef(false);

  const getAudioContext = () => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  // Synthesize a warm, expressive felt-piano note with natural harmonics & filter decay
  const playPianoNote = (
    ctx: AudioContext,
    freq: number,
    velocity = 0.75,
    durationSec = 2.6,
    isBass = false
  ) => {
    const dry = dryGainRef.current;
    const wet = wetGainRef.current;
    if (!dry || !wet || !isPlayingRef.current) return;

    const now = ctx.currentTime;
    const humanVel = velocity * (0.9 + Math.random() * 0.2);

    // Filter envelope: starts warm on hammer strike and smoothly darkens as string rings
    const noteFilter = ctx.createBiquadFilter();
    noteFilter.type = "lowpass";
    const startCutoff = isBass ? 520 : Math.min(1350, freq * 3.4);
    const endCutoff = isBass ? 180 : 320;
    noteFilter.frequency.setValueAtTime(startCutoff, now);
    noteFilter.frequency.exponentialRampToValueAtTime(endCutoff, now + durationSec * 0.85);
    noteFilter.Q.setValueAtTime(0.45, now);

    // Amplitude envelope: gentle piano hammer strike + natural exponential decay
    const noteGain = ctx.createGain();
    const peak = (isBass ? 0.19 : 0.13) * humanVel;
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(peak, now + 0.014);
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.45, now + 0.28);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    // Piano string harmonic stack (fundamental + soft 2nd & 3rd partials)
    const harmonics: { ratio: number; gain: number; type: OscillatorType; detune: number }[] = [
      { ratio: 1, gain: 0.78, type: "triangle", detune: 0 },
      { ratio: 1, gain: 0.35, type: "sine", detune: 2.2 }, // unison string shimmer
      { ratio: 2, gain: isBass ? 0.32 : 0.22, type: "sine", detune: 0.8 },
      { ratio: 3, gain: isBass ? 0.12 : 0.06, type: "sine", detune: -1.1 },
    ];

    harmonics.forEach((h) => {
      const osc = ctx.createOscillator();
      const hGain = ctx.createGain();
      osc.type = h.type;
      osc.frequency.setValueAtTime(freq * h.ratio, now);
      osc.detune.setValueAtTime(h.detune, now);
      hGain.gain.setValueAtTime(h.gain, now);

      osc.connect(hGain);
      hGain.connect(noteFilter);
      osc.start(now);
      osc.stop(now + durationSec + 0.1);
    });

    noteFilter.connect(noteGain);
    noteGain.connect(dry);
    noteGain.connect(wet);
  };

  const triggerStep = (ctx: AudioContext) => {
    if (!isPlayingRef.current) return;
    const step = PIANO_SCORE[stepIndexRef.current % PIANO_SCORE.length];
    const baseVel = step.vel ?? 0.65;

    if (step.bass) {
      playPianoNote(ctx, step.bass, baseVel * 0.85, 3.8, true);
    }
    playPianoNote(ctx, step.arp, baseVel * 0.62, 2.2, false);
    if (step.melody) {
      // Slight expressive touch delay on melody notes
      window.setTimeout(() => {
        if (isPlayingRef.current) {
          playPianoNote(ctx, step.melody!, baseVel * 0.92, 3.2, false);
        }
      }, 18);
    }

    stepIndexRef.current = (stepIndexRef.current + 1) % PIANO_SCORE.length;
  };

  const startAmbientSound = (ctx: AudioContext) => {
    if (isPlayingRef.current) return;

    try {
      isPlayingRef.current = true;
      stepIndexRef.current = 0;

      // Master volume bus with gentle fade-in
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.42, ctx.currentTime + 1.2);
      masterGain.connect(ctx.destination);
      masterGainRef.current = masterGain;

      // Dry direct piano path
      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.68, ctx.currentTime);
      dryGain.connect(masterGain);
      dryGainRef.current = dryGain;

      // Warm room reverb bus (ConvolverNode)
      const reverb = ctx.createConvolver();
      reverb.buffer = createReverbImpulse(ctx, 2.6, 2.6);

      const reverbTone = ctx.createBiquadFilter();
      reverbTone.type = "lowpass";
      reverbTone.frequency.setValueAtTime(1100, ctx.currentTime);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.48, ctx.currentTime);

      wetGain.connect(reverb);
      reverb.connect(reverbTone);
      reverbTone.connect(masterGain);
      reverbRef.current = reverb;
      wetGainRef.current = wetGain;

      // Play first beat immediately, then flow steadily (~72 BPM eighth notes = 420ms)
      triggerStep(ctx);
      stepTimerRef.current = window.setInterval(() => {
        triggerStep(ctx);
      }, 420);
    } catch {
      // Audio autoplay policy catch
    }
  };

  const stopAmbientSound = () => {
    isPlayingRef.current = false;

    if (stepTimerRef.current !== null) {
      window.clearInterval(stepTimerRef.current);
      stepTimerRef.current = null;
    }

    if (masterGainRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const master = masterGainRef.current;
      const dry = dryGainRef.current;
      const wet = wetGainRef.current;
      const reverb = reverbRef.current;

      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.7);

      window.setTimeout(() => {
        try {
          dry?.disconnect();
          wet?.disconnect();
          reverb?.disconnect();
          master.disconnect();
        } catch {
          // Already stopped/disconnected
        }
      }, 750);

      dryGainRef.current = null;
      wetGainRef.current = null;
      reverbRef.current = null;
      masterGainRef.current = null;
    }
  };

  const toggleAudio = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (isMuted) {
      setIsMuted(false);
      startAmbientSound(ctx);
    } else {
      setIsMuted(true);
      stopAmbientSound();
    }
  };

  const playClick = () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.06);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.032, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.065);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // Ignore audio error
    }
  };

  const playHover = () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(329.63, now);
      osc.frequency.exponentialRampToValueAtTime(392.0, now + 0.05);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.012, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.055);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.06);
    } catch {
      // Ignore
    }
  };

  const playLaser = () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(196, now + 0.16);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.025, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.17);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    } catch {
      // Ignore
    }
  };

  const playWarp = () => {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(196, now);
      osc.frequency.exponentialRampToValueAtTime(329.63, now + 0.24);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.03, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.26);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.27);
    } catch {
      // Ignore
    }
  };

  const playSuccess = () => {
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      [220.0, 261.63, 329.63, 392.0].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.09);
        gain.gain.setValueAtTime(0.0001, now + i * 0.09);
        gain.gain.linearRampToValueAtTime(0.024, now + i * 0.09 + 0.035);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + i * 0.09 + 0.55);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.58);
      });
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    return () => {
      stopAmbientSound();
    };
  }, []);

  return (
    <AudioContext.Provider
      value={{
        isMuted,
        toggleAudio,
        playClick,
        playHover,
        playLaser,
        playWarp,
        playSuccess,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
