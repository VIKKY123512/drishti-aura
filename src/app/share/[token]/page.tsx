'use client';
import { apiFetch, apiUrl } from '@/lib/api';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Flag, Sparkles } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';

interface SharedPayload {
  video: {
    id: string;
    aspectRatio: string;
    streamUrl: string;
    downloadUrl: string;
  };
  ceremony: {
    participantName: string;
    dedicationMessage?: string | null;
    completedAt: string;
  };
}

export default function ShareResultPage() {
  const params = useParams<{ token: string }>();
  const { dict } = useApp();
  const [data, setData] = useState<SharedPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reported, setReported] = useState(false);

  useEffect(() => {
    apiFetch(`/api/shares/${params.token}`, { cache: 'no-store' })
      .then(async (r) => {
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || dict.share.expired);
        setData(json);
      })
      .catch((e) => setError(e instanceof Error ? e.message : dict.share.expired));
  }, [params.token, dict.share.expired]);

  const handleReport = async () => {
    await apiFetch(`/api/shares/${params.token}/report`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reason: 'User reported shared content' }),
    });
    setReported(true);
  };

  if (error) {
    return (
      <div className="glass-surface mx-auto max-w-lg rounded-3xl p-10 text-center">
        <h1 className="text-xl font-bold">Link Unavailable</h1>
        <p className="mt-2 text-sm text-slate-500">{error}</p>
        <Link
          href="/start"
          className="mt-6 inline-block rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950"
        >
          {dict.share.cta}
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3.5 py-1 text-xs font-semibold text-amber-500">
        <Sparkles className="h-3.5 w-3.5" />
        {dict.share.title}
      </span>
      <h1 className="text-3xl font-bold">
        Warm Blessings for {data.ceremony.participantName}
      </h1>
      {data.ceremony.dedicationMessage && (
        <p className="text-sm italic text-slate-600 dark:text-slate-300">
          &ldquo;{data.ceremony.dedicationMessage}&rdquo;
        </p>
      )}

      <div className="glass-surface rounded-3xl p-4">
        <video
          src={apiUrl(data.video.streamUrl)}
          controls
          playsInline
          className="mx-auto max-h-[520px] w-full rounded-2xl bg-black"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/start"
          className="rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg"
        >
          {dict.share.cta}
        </Link>
        <button
          type="button"
          disabled={reported}
          onClick={() => void handleReport()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-3 text-xs text-slate-500 dark:border-slate-700"
        >
          <Flag className="h-3.5 w-3.5" />
          {reported ? 'Reported' : dict.share.report}
        </button>
      </div>
    </div>
  );
}
