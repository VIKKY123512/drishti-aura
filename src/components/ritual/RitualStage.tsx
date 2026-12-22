'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Subtitles,
  LogOut,
  Flame,
} from 'lucide-react';
import { getDictionary, interpolate } from '@/i18n';
import { getRitualThemeById } from '@/lib/ritual/themes';
import { useNarration } from '@/hooks/useNarration';

interface RitualStageProps {
  sessionId: string;
  participantName: string;
  languageCode: string;
  voiceGender: 'female' | 'male';
  ritualThemeId: string;
  durationSeconds: number;
  dedicationMessage?: string | null;
  onComplete: () => void;
  onLeave: () => void;
}

export function RitualStage({
  participantName,
  languageCode,
  voiceGender,
  ritualThemeId,
  durationSeconds,
  dedicationMessage,
  onComplete,
  onLeave,
}: RitualStageProps) {
  const dict = useMemo(() => getDictionary(languageCode), [languageCode]);
  const theme = useMemo(() => getRitualThemeById(ritualThemeId), [ritualThemeId]);
  const steps = useMemo(
    () =>
      dict.ritual.narrationSteps.map((s) =>
        interpolate(s, { name: participantName })
      ),
    [dict, participantName]
  );

  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const lastSpokenStep = useRef<number>(-1);
  const completedRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const { speak, stop } = useNarration();

  const progress = Math.min(100, (elapsed / durationSeconds) * 100);
  const currentStepIndex = Math.min(
    steps.length - 1,
    Math.floor((elapsed / durationSeconds) * steps.length)
  );

  // Subtle Web Audio meditative ambient harmonic drone
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const gain = ctx.createGain();
      gain.gain.value = muted ? 0 : 0.035;
      gain.connect(ctx.destination);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.value = 174; // Warm meditative low harmonic
      osc1.connect(gain);

      const osc2 = ctx.createOscillator();
      osc2.type = 'sine';
      osc2.frequency.value = 261.63;
      osc2.connect(gain);

      osc1.start();
      osc2.start();
      audioCtxRef.current = ctx;
      gainRef.current = gain;

      return () => {
        osc1.stop();
        osc2.stop();
        void ctx.close();
      };
    } catch {
      return undefined;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (gainRef.current) {
      gainRef.current.gain.value = muted || paused ? 0 : 0.035;
    }
    if (muted) stop();
  }, [muted, paused, stop]);

  // Step timer
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setElapsed((prev) => {
        const next = prev + 0.25;
        if (next >= durationSeconds && !completedRef.current) {
          completedRef.current = true;
          setTimeout(() => onComplete(), 600);
          return durationSeconds;
        }
        return next;
      });
    }, 250);
    return () => clearInterval(id);
  }, [paused, durationSeconds, onComplete]);

  // Trigger voice narration when entering each stage
  useEffect(() => {
    if (paused || muted) return;
    if (currentStepIndex !== lastSpokenStep.current) {
      lastSpokenStep.current = currentStepIndex;
      void speak({
        text: steps[currentStepIndex],
        languageCode,
        gender: voiceGender,
        rate: 0.92,
      });
    }
  }, [currentStepIndex, paused, muted, steps, languageCode, voiceGender, speak]);

  useEffect(() => () => stop(), [stop]);

  const handleRestart = () => {
    stop();
    lastSpokenStep.current = -1;
    completedRef.current = false;
    setElapsed(0);
    setPaused(false);
  };

  return (
    <div
      className="relative flex min-h-[82vh] flex-col items-center justify-between overflow-hidden rounded-3xl border border-amber-400/25 p-6 text-white shadow-2xl sm:p-10"
      style={{ background: theme.bgGradient }}
    >
      {/* Ambient floating gold particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 18 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: theme.particleHex,
              left: `${(i * 19) % 94 + 3}%`,
              top: `${(i * 23) % 88 + 6}%`,
            }}
            animate={
              paused
                ? {}
                : {
                    y: [-14, 14, -14],
                    opacity: [0.2, 0.85, 0.2],
                    scale: [0.8, 1.4, 0.8],
                  }
            }
            transition={{
              duration: 4 + (i % 4),
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      {/* Top Status & Progress */}
      <div className="relative z-10 w-full max-w-2xl">
        <div className="flex items-center justify-between text-xs text-amber-200/90">
          <span>
            {dict.ritual.stepLabel} {currentStepIndex + 1} / {steps.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-purple-400"
            animate={{ width: `${progress}%` }}
            transition={{ ease: 'linear', duration: 0.25 }}
          />
        </div>
      </div>

      {/* Central Animated Mandala, Protective Rings & Traditional Diya */}
      <div className="relative z-10 my-8 flex flex-col items-center">
        <div className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80">
          {/* Outer protective mandala SVG */}
          <motion.svg
            viewBox="0 0 240 240"
            className="absolute inset-0 h-full w-full"
            animate={paused ? {} : { rotate: 360 }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="120"
              cy="120"
              r="112"
              fill="none"
              stroke={theme.accentHex}
              strokeWidth="1.2"
              strokeDasharray="6 6"
              opacity="0.7"
            />
            {Array.from({ length: 12 }).map((_, idx) => (
              <ellipse
                key={idx}
                cx="120"
                cy="42"
                rx="10"
                ry="26"
                fill="none"
                stroke={theme.accentHex}
                strokeWidth="1.1"
                opacity="0.55"
                transform={`rotate(${idx * 30} 120 120)`}
              />
            ))}
          </motion.svg>

          {/* Counter-rotating inner lotus geometry */}
          <motion.svg
            viewBox="0 0 240 240"
            className="absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)]"
            animate={paused ? {} : { rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="120"
              cy="120"
              r="88"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.9"
              opacity="0.3"
            />
            {Array.from({ length: 8 }).map((_, idx) => (
              <polygon
                key={idx}
                points="120,26 132,64 120,76 108,64"
                fill={theme.accentHex}
                opacity="0.28"
                transform={`rotate(${idx * 45} 120 120)`}
              />
            ))}
          </motion.svg>

          {/* Center Drishti Aura Medallion & Diya Flame */}
          <motion.div
            animate={paused ? {} : { scale: [1, 1.08, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex h-28 w-28 flex-col items-center justify-center rounded-full border border-amber-300/60 bg-slate-950/75 shadow-[0_0_55px_rgba(245,158,11,0.45)] backdrop-blur-md"
          >
            <Flame className="h-10 w-10 text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
            <span className="mt-1 text-xs font-semibold tracking-wider text-amber-200">
              {participantName}
            </span>
          </motion.div>
        </div>

        {dedicationMessage && (
          <p className="mt-3 max-w-md text-center text-xs italic text-amber-200/80">
            &ldquo;{dedicationMessage}&rdquo;
          </p>
        )}

        {/* Synchronized Narration Captions */}
        {showCaptions && (
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 max-w-xl rounded-2xl border border-white/15 bg-black/45 px-5 py-3.5 text-center text-sm leading-relaxed text-amber-50 backdrop-blur-md sm:text-base"
          >
            {steps[currentStepIndex]}
          </motion.div>
        )}
      </div>

      {/* Controls Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {paused ? dict.ritual.resume : dict.ritual.pause}
        </button>

        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium hover:bg-white/20"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          {muted ? dict.ritual.unmute : dict.ritual.mute}
        </button>

        <button
          type="button"
          onClick={() => setShowCaptions((c) => !c)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium hover:bg-white/20"
        >
          <Subtitles className="h-4 w-4" />
          {dict.ritual.captions}
        </button>

        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-medium hover:bg-white/20"
        >
          <RotateCcw className="h-4 w-4" />
          {dict.ritual.restart}
        </button>

        <button
          type="button"
          onClick={() => {
            stop();
            onLeave();
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/40 bg-rose-500/20 px-3.5 py-2 text-xs font-medium text-rose-100 hover:bg-rose-500/30"
        >
          <LogOut className="h-4 w-4" />
          {dict.ritual.leave}
        </button>
      </div>
    </div>
  );
}
