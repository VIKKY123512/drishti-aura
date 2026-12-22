'use client';
import { apiFetch } from '@/lib/api';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Film, Sparkles } from 'lucide-react';

interface SessionItem {
  id: string;
  participantName: string;
  languageCode: string;
  status: string;
  createdAt: string;
}

interface VideoItem {
  id: string;
  sessionId: string;
  aspectRatio: string;
  status: string;
  createdAt: string;
}

export default function HistoryPage() {
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiFetch('/api/rituals').then((r) => r.json()),
      apiFetch('/api/videos').then((r) => r.json()),
    ])
      .then(([r, v]) => {
        setSessions(r.sessions || []);
        setVideos(v.videos || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="py-16 text-center text-sm">Loading your history...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Previous Experiences</h1>
        <Link
          href="/start"
          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950"
        >
          <Sparkles className="h-3.5 w-3.5" />
          New Ritual
        </Link>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Generated Videos</h2>
        {videos.length === 0 ? (
          <p className="glass-surface rounded-2xl p-6 text-sm text-slate-500">
            No generated videos yet. Complete a ritual to create your first personalized MP4 video.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {videos.map((v) => (
              <Link
                key={v.id}
                href={`/video/${v.id}`}
                className="glass-surface flex items-center justify-between rounded-2xl p-4 hover:border-amber-400"
              >
                <div className="flex items-center gap-3">
                  <Film className="h-5 w-5 text-amber-500" />
                  <div>
                    <p className="text-sm font-semibold">MP4 ({v.aspectRatio})</p>
                    <p className="text-xs text-slate-500">
                      {new Date(v.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-500">
                  {v.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Ritual Sessions</h2>
        {sessions.length === 0 ? (
          <p className="glass-surface rounded-2xl p-6 text-sm text-slate-500">
            No rituals recorded yet.
          </p>
        ) : (
          <div className="space-y-2.5">
            {sessions.map((s) => (
              <Link
                key={s.id}
                href={`/result/${s.id}`}
                className="glass-surface flex items-center justify-between rounded-2xl p-4 hover:border-amber-400"
              >
                <div>
                  <p className="text-sm font-semibold">{s.participantName}</p>
                  <p className="text-xs text-slate-500">
                    Language: {s.languageCode.toUpperCase()} •{' '}
                    {new Date(s.createdAt).toLocaleString()}
                  </p>
                </div>
                <span className="rounded-full border border-slate-300 px-2.5 py-0.5 text-xs dark:border-slate-700">
                  {s.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
