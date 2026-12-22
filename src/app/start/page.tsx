'use client';
import { apiFetch } from '@/lib/api';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Upload, Volume2 } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { SUPPORTED_LANGUAGES, type LanguageCode } from '@/i18n/config';
import { DEFAULT_RITUAL_THEMES } from '@/lib/ritual/themes';
import { useNarration } from '@/hooks/useNarration';

export default function StartRitualPage() {
  const router = useRouter();
  const { language, setLanguage, voiceGender, setVoiceGender, dict } = useApp();
  const { speak, speaking } = useNarration();

  const [participantName, setParticipantName] = useState('');
  const [ritualThemeId, setRitualThemeId] = useState(DEFAULT_RITUAL_THEMES[0].id);
  const [durationSeconds, setDurationSeconds] = useState(30);
  const [dedicationMessage, setDedicationMessage] = useState('');
  const [photoConsent, setPhotoConsent] = useState(false);
  const [photoKey, setPhotoKey] = useState<string | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePhotoUpload = async (file: File) => {
    if (!photoConsent) {
      setError('Please check the decorative photo consent box before uploading.');
      return;
    }
    setUploadingPhoto(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append('consent', 'true');
      fd.append('file', file);
      const res = await apiFetch('/api/uploads/photo', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setPhotoKey(data.key);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Photo upload failed.');
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const name = participantName.trim() || 'Guest';
    setSubmitting(true);
    try {
      const res = await apiFetch('/api/rituals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participantName: name,
          languageCode: language,
          voiceGender,
          ritualThemeId,
          durationSeconds,
          dedicationMessage: dedicationMessage.trim() || null,
          decorativePhotoKey: photoConsent ? photoKey : null,
          photoConsent,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not start session');
      router.push(`/ritual/${data.session.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start ritual.');
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-300">
          <Sparkles className="h-3.5 w-3.5" />
          {dict.hero.badge}
        </span>
        <h1 className="mt-3 text-3xl font-bold">{dict.start.title}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          {dict.start.subtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-surface space-y-6 rounded-3xl p-6 sm:p-8">
        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-600 dark:text-rose-300">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold">{dict.start.nameLabel}</label>
          <input
            type="text"
            maxLength={60}
            value={participantName}
            onChange={(e) => setParticipantName(e.target.value)}
            placeholder={dict.start.namePlaceholder}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-900/80"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-semibold">{dict.start.languageLabel}</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-900/80"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold">{dict.start.voiceLabel}</label>
            <div className="mt-2 flex gap-2">
              {(['female', 'male'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setVoiceGender(g)}
                  className={`flex-1 rounded-xl border px-3 py-3 text-sm font-medium transition ${
                    voiceGender === g
                      ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-200'
                      : 'border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {g === 'female' ? dict.start.female : dict.start.male}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                void speak({
                  text: dict.ritual.narrationSteps[0].replace(
                    '{{name}}',
                    participantName.trim() || 'Friend'
                  ),
                  languageCode: language,
                  gender: voiceGender,
                })
              }
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-amber-600 hover:underline dark:text-amber-300"
            >
              <Volume2 className="h-3.5 w-3.5" />
              {speaking ? 'Playing preview...' : 'Preview voice narration'}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold">{dict.start.durationLabel}</label>
          <div className="mt-2 grid grid-cols-3 gap-2.5">
            {[
              { sec: 20, label: 'Quick (20s)' },
              { sec: 35, label: 'Balanced (35s)' },
              { sec: 60, label: 'Serene (60s)' },
            ].map((opt) => (
              <button
                key={opt.sec}
                type="button"
                onClick={() => setDurationSeconds(opt.sec)}
                className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                  durationSeconds === opt.sec
                    ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-200'
                    : 'border-slate-300 dark:border-slate-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold">{dict.start.themeLabel}</label>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {DEFAULT_RITUAL_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setRitualThemeId(t.id)}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 text-start transition ${
                  ritualThemeId === t.id
                    ? 'border-amber-400 ring-2 ring-amber-400/30'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <span
                  className="mt-0.5 h-8 w-8 shrink-0 rounded-lg border border-white/20"
                  style={{ background: t.bgGradient }}
                />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {t.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold">{dict.start.dedicationLabel}</label>
          <input
            type="text"
            maxLength={160}
            value={dedicationMessage}
            onChange={(e) => setDedicationMessage(e.target.value)}
            placeholder={dict.start.dedicationPlaceholder}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm outline-none focus:border-amber-500 dark:border-slate-700 dark:bg-slate-900/80"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
          <p className="text-sm font-semibold">{dict.start.photoLabel}</p>
          <label className="mt-2 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
            <input
              type="checkbox"
              checked={photoConsent}
              onChange={(e) => setPhotoConsent(e.target.checked)}
              className="mt-0.5 rounded"
            />
            <span>{dict.start.photoConsent}</span>
          </label>
          <div className="mt-3 flex items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-amber-500/30 px-3.5 py-2 text-xs font-medium hover:bg-amber-500/10">
              <Upload className="h-3.5 w-3.5" />
              {uploadingPhoto ? 'Uploading...' : photoKey ? 'Photo Ready ✓' : 'Choose Optional Image'}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handlePhotoUpload(file);
                }}
              />
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 hover:opacity-95 disabled:opacity-60"
        >
          {submitting ? 'Preparing Ritual Sanctuary...' : dict.start.beginButton}
        </button>

        <p className="text-center text-xs text-slate-500 dark:text-slate-400">
          {dict.start.guestNote}
        </p>
      </form>
    </div>
  );
}
