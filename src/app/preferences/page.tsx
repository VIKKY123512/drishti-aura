'use client';
import { apiFetch } from '@/lib/api';

import React, { useEffect, useState } from 'react';
import { Volume2, Square, CheckCircle2 } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { SUPPORTED_LANGUAGES, type LanguageCode } from '@/i18n/config';
import { useNarration } from '@/hooks/useNarration';

interface ProviderStatus {
  provider: string;
  label: string;
  configured: boolean;
  active: boolean;
}

export default function PreferencesPage() {
  const {
    language,
    setLanguage,
    voiceGender,
    setVoiceGender,
    narrationRate,
    setNarrationRate,
    narrationVolume,
    setNarrationVolume,
    dict,
    user,
  } = useApp();
  const { speak, stop, speaking, providerUsed, notice } = useNarration();
  const [providers, setProviders] = useState<ProviderStatus[]>([]);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    apiFetch(`/api/tts/voices?lang=${language}`)
      .then((r) => r.json())
      .then((d) => setProviders(d.providers || []))
      .catch(() => {});
  }, [language]);

  const handleSave = async () => {
    setSavedMsg(null);
    if (user) {
      const res = await apiFetch('/api/preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          languageCode: language,
          voiceGender,
          narrationRate,
          narrationVol: narrationVolume,
        }),
      });
      if (res.ok) setSavedMsg('Preferences synced to your account.');
    } else {
      setSavedMsg('Preferences saved on this device.');
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">{dict.nav.preferences}</h1>
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Select your language, voice gender, speaking speed, and volume. Preview narration live before entering a ritual.
      </p>

      <div className="glass-surface space-y-6 rounded-3xl p-6 sm:p-8">
        <div>
          <label className="block text-sm font-semibold">Language (14 Supported)</label>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {SUPPORTED_LANGUAGES.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => setLanguage(l.code as LanguageCode)}
                className={`rounded-xl border px-3 py-2.5 text-start text-sm transition ${
                  language === l.code
                    ? 'border-amber-500 bg-amber-500/15 font-semibold text-amber-700 dark:text-amber-200'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <span className="block">{l.nativeName}</span>
                <span className="text-xs opacity-70">
                  {l.name} {l.dir === 'rtl' ? '• RTL' : ''}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold">Voice Gender</label>
            <div className="mt-2 flex gap-2">
              {(['female', 'male'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setVoiceGender(g)}
                  className={`flex-1 rounded-xl border py-2.5 text-sm font-medium ${
                    voiceGender === g
                      ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-200'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {g === 'female' ? dict.start.female : dict.start.male}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="flex justify-between text-xs font-semibold">
                <span>Narration Speed</span>
                <span>{narrationRate.toFixed(2)}x</span>
              </label>
              <input
                type="range"
                min={0.7}
                max={1.3}
                step={0.05}
                value={narrationRate}
                onChange={(e) => setNarrationRate(Number(e.target.value))}
                className="mt-1 w-full accent-amber-500"
              />
            </div>
            <div>
              <label className="flex justify-between text-xs font-semibold">
                <span>Volume</span>
                <span>{Math.round(narrationVolume * 100)}%</span>
              </label>
              <input
                type="range"
                min={0.1}
                max={1}
                step={0.05}
                value={narrationVolume}
                onChange={(e) => setNarrationVolume(Number(e.target.value))}
                className="mt-1 w-full accent-amber-500"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() =>
              void speak({
                text: dict.ritual.narrationSteps[0].replace('{{name}}', 'Friend'),
                languageCode: language,
                gender: voiceGender,
                rate: narrationRate,
                volume: narrationVolume,
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-400"
          >
            <Volume2 className="h-4 w-4" />
            {speaking ? 'Speaking...' : 'Play Audio Preview'}
          </button>
          {speaking && (
            <button
              type="button"
              onClick={stop}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-sm dark:border-slate-700"
            >
              <Square className="h-4 w-4" />
              Stop
            </button>
          )}
          <button
            type="button"
            onClick={() => void handleSave()}
            className="rounded-xl border border-amber-500/40 px-5 py-2.5 text-sm font-semibold hover:bg-amber-500/10"
          >
            Save Preferences
          </button>
        </div>

        {savedMsg && (
          <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-500">
            <CheckCircle2 className="h-4 w-4" />
            {savedMsg}
          </p>
        )}
        {notice && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Active Provider: <strong>{providerUsed}</strong> — {notice}
          </p>
        )}

        <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Configured TTS Providers
          </p>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {providers.map((p) => (
              <div
                key={p.provider}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs dark:border-slate-800"
              >
                <span>{p.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-semibold ${
                    p.active
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : p.configured
                      ? 'bg-amber-500/15 text-amber-500'
                      : 'bg-slate-500/15 text-slate-400'
                  }`}
                >
                  {p.active ? 'Active' : p.configured ? 'Ready' : 'Not Configured'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
