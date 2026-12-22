'use client';
import { apiFetch } from '@/lib/api';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { RitualStage } from '@/components/ritual/RitualStage';

interface RitualSession {
  id: string;
  participantName: string;
  languageCode: string;
  voiceGender: 'female' | 'male';
  ritualThemeId: string;
  durationSeconds: number;
  dedicationMessage?: string | null;
}

export default function RitualExperiencePage() {
  const params = useParams<{ sessionId: string }>();
  const router = useRouter();
  const [session, setSession] = useState<RitualSession | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiFetch(`/api/rituals/${params.sessionId}`, { cache: 'no-store' })
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || 'Session not found');
        setSession(d.session);
        await apiFetch(`/api/rituals/${params.sessionId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'IN_PROGRESS' }),
        });
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Unable to load ritual.'));
  }, [params.sessionId]);

  const handleComplete = async () => {
    await apiFetch(`/api/rituals/${params.sessionId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'COMPLETED' }),
    });
    router.push(`/result/${params.sessionId}`);
  };

  const handleLeave = async () => {
    await apiFetch(`/api/rituals/${params.sessionId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'ABANDONED' }),
    });
    router.push('/start');
  };

  if (error) {
    return (
      <div className="glass-surface mx-auto max-w-lg rounded-2xl p-8 text-center">
        <p className="text-rose-500">{error}</p>
        <button
          type="button"
          onClick={() => router.push('/start')}
          className="mt-4 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
        >
          Start a New Experience
        </button>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
      </div>
    );
  }

  return (
    <RitualStage
      sessionId={session.id}
      participantName={session.participantName}
      languageCode={session.languageCode}
      voiceGender={session.voiceGender}
      ritualThemeId={session.ritualThemeId}
      durationSeconds={session.durationSeconds}
      dedicationMessage={session.dedicationMessage}
      onComplete={() => void handleComplete()}
      onLeave={() => void handleLeave()}
    />
  );
}
