'use client';
import { apiFetch } from '@/lib/api';

import { useCallback, useRef, useState } from 'react';
import { getLanguageMeta } from '@/i18n/config';

export interface SpeakOptions {
  text: string;
  languageCode: string;
  gender: 'female' | 'male';
  rate?: number;
  volume?: number;
}

export function useNarration() {
  const [speaking, setSpeaking] = useState(false);
  const [providerUsed, setProviderUsed] = useState<string>('browser_fallback');
  const [notice, setNotice] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, []);

  const speak = useCallback(
    async (opts: SpeakOptions) => {
      stop();
      setNotice(null);
      const rate = opts.rate ?? 0.95;
      const volume = opts.volume ?? 0.9;

      try {
        const res = await apiFetch('/api/tts/synthesize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: opts.text,
            languageCode: opts.languageCode,
            gender: opts.gender,
            rate,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          setProviderUsed(data.provider || 'browser_fallback');
          if (data.notice) setNotice(data.notice);

          if (data.mode === 'audio_base64' && data.audioBase64) {
            const audio = new Audio(
              `data:${data.mimeType || 'audio/mpeg'};base64,${data.audioBase64}`
            );
            audio.volume = volume;
            audioRef.current = audio;
            setSpeaking(true);
            audio.onended = () => setSpeaking(false);
            audio.onerror = () => setSpeaking(false);
            await audio.play();
            return;
          }
        }
      } catch {
        // Fall through cleanly to browser SpeechSynthesis
      }

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const meta = getLanguageMeta(opts.languageCode);
        const utter = new SpeechSynthesisUtterance(opts.text);
        utter.lang = meta.bcp47;
        utter.rate = rate;
        utter.volume = volume;

        const voices = window.speechSynthesis.getVoices();
        const langPrefix = meta.code.toLowerCase();
        const matching = voices.filter((v) =>
          v.lang.toLowerCase().startsWith(langPrefix)
        );
        if (matching.length > 0) {
          const preferred =
            matching.find((v) =>
              opts.gender === 'male'
                ? /male|mohan|madhur|prabhat|david|hamed|sergio|henri/i.test(v.name)
                : /female|shruti|swara|neerja|zira|zariyah|elvira|denise/i.test(v.name)
            ) || matching[0];
          utter.voice = preferred;
        }
        utter.onstart = () => setSpeaking(true);
        utter.onend = () => setSpeaking(false);
        utter.onerror = () => setSpeaking(false);
        window.speechSynthesis.speak(utter);
      }
    },
    [stop]
  );

  return { speak, stop, speaking, providerUsed, notice };
}
