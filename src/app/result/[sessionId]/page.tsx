'use client';
import { apiFetch } from '@/lib/api';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { CheckCircle2, Film, RotateCcw, Sparkles } from 'lucide-react';
import { getDictionary, interpolate } from '@/i18n';
import { getLanguageMeta } from '@/i18n/config';
import { getRitualThemeById } from '@/lib/ritual/themes';

interface RitualSession {
  id: string;
  participantName: string;
  languageCode: string;
  voiceGender: 'female' | 'male';
  ritualThemeId: string;
  dedicationMessage?: string | null;
  completedAt?: string | null;
  createdAt: string;
}

export default function ResultPage() {
  const params = useParams<{ sessionId: string }>();
  const router = useRouter();
  const [session, setSession] = useState<RitualSession | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9' | '1:1'>('9:16');
  const [includeMusic, setIncludeMusic] = useState(true);
  const [includeCaptions, setIncludeCaptions] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch(`/api/rituals/${params.sessionId}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (d.session) setSession(d.session);
        else setError(d.error || 'Result not found');
      })
      .catch(() => setError('Unable to load result.'));
  }, [params.sessionId]);

  const handleGenerateVideo = async () => {
    if (!session) return;
    setGenerating(true);
    setError(null);
    try {
      const res = await apiFetch('/api/videos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: session.id,
          aspectRatio,
          voiceGender: session.voiceGender,
          includeMusic,
          includeCaptions,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to queue video');
      router.push(`/video/${data.video.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Video generation failed.');
      setGenerating(false);
    }
  };

  if (error && !session) {
    return (
      <div className="glass-surface mx-auto max-w-lg rounded-2xl p-8 text-center">
        <p className="text-rose-500">{error}</p>
        <Link href="/start" className="mt-4 inline-block text-amber-500 underline">
          Start a new experience
        </Link>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
      </div>
    );
  }

  const dict = getDictionary(session.languageCode);
  const langMeta = getLanguageMeta(session.languageCode);
  const theme = getRitualThemeById(session.ritualThemeId);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div
        className="relative overflow-hidden rounded-3xl border border-amber-400/30 p-8 text-center text-white shadow-2xl sm:p-12"
        style={{ background: theme.bgGradient }}
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-amber-300" />
        <h1 className="mt-4 text-3xl font-bold">{dict.result.title}</h1>
        <p className="mt-3 text-lg text-amber-100">
          {interpolate(dict.result.greeting, { name: session.participantName })}
        </p>
        {session.dedicationMessage && (
          <p className="mt-2 text-sm italic text-amber-200/85">
            &ldquo;{session.dedicationMessage}&rdquo;
          </p>
        )}
        <p className="mx-auto mt-4 max-w-xl text-xs text-slate-300">
          {dict.result.completionNote}
        </p>

        <div className="mt-6 grid gap-3 rounded-2xl bg-black/35 p-4 text-xs sm:grid-cols-3">
          <div>
            <span className="block text-slate-400">{dict.result.language}</span>
            <span className="font-semibold">
              {langMeta.nativeName} ({langMeta.name})
            </span>
          </div>
          <div>
            <span className="block text-slate-400">{dict.result.theme}</span>
            <span className="font-semibold">{theme.name}</span>
          </div>
          <div>
            <span className="block text-slate-400">{dict.result.completedAt}</span>
            <span className="font-semibold">
              {new Date(session.completedAt || session.createdAt).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Personalized MP4 Video Configuration Card */}
      <div className="glass-surface space-y-5 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-amber-500" />
          <h2 className="text-xl font-bold">{dict.result.generateVideo}</h2>
        </div>

        {error && (
          <p className="rounded-xl bg-rose-500/10 p-3 text-xs text-rose-500">{error}</p>
        )}

        <div>
          <p className="text-sm font-semibold">{dict.video.aspectRatio}</p>
          <div className="mt-2 grid grid-cols-3 gap-2.5">
            {[
              { id: '9:16' as const, label: '9:16 Vertical', hint: 'WhatsApp / Reels' },
              { id: '16:9' as const, label: '16:9 Landscape', hint: 'YouTube / TV' },
              { id: '1:1' as const, label: '1:1 Square', hint: 'Social Posts' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setAspectRatio(opt.id)}
                className={`rounded-xl border p-3 text-center transition ${
                  aspectRatio === opt.id
                    ? 'border-amber-500 bg-amber-500/15 text-amber-700 dark:text-amber-200'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <span className="block text-sm font-semibold">{opt.label}</span>
                <span className="text-[11px] opacity-70">{opt.hint}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-5 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeMusic}
              onChange={(e) => setIncludeMusic(e.target.checked)}
            />
            {dict.video.music}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeCaptions}
              onChange={(e) => setIncludeCaptions(e.target.checked)}
            />
            {dict.video.captions}
          </label>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={generating}
            onClick={() => void handleGenerateVideo()}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg hover:opacity-95 disabled:opacity-60"
          >
            <Film className="h-4 w-4" />
            {generating ? 'Queueing MP4 Render...' : dict.result.generateVideo}
          </button>
          <Link
            href="/start"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-medium dark:border-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            {dict.result.startAnother}
          </Link>
        </div>
      </div>
    </div>
  );
}
