'use client';
import { apiFetch } from '@/lib/api';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Film, History, Link2, Trash2, Sparkles } from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';

export default function DashboardPage() {
  const router = useRouter();
  const { user, authLoading, logout, dict } = useApp();
  const [counts, setCounts] = useState({ sessions: 0, videos: 0, shares: 0 });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    Promise.all([
      apiFetch('/api/rituals').then((r) => r.json()),
      apiFetch('/api/videos').then((r) => r.json()),
      apiFetch('/api/shares').then((r) => r.json()),
    ])
      .then(([r, v, s]) => {
        setCounts({
          sessions: (r.sessions || []).length,
          videos: (v.videos || []).length,
          shares: (s.links || []).length,
        });
      })
      .catch(() => {});
  }, []);

  const handleDeleteAccount = async () => {
    if (!confirm('Permanently delete your account, rituals, and generated videos?')) {
      return;
    }
    setDeleting(true);
    const res = await apiFetch('/api/auth/delete-account', { method: 'DELETE' });
    if (res.ok) {
      await logout();
      router.push('/');
    } else {
      setDeleting(false);
    }
  };

  if (authLoading) {
    return <div className="py-20 text-center text-sm">Loading dashboard...</div>;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">
            {user ? `Welcome, ${user.displayName}` : 'Guest Dashboard'}
          </h1>
          <p className="text-xs text-slate-500">
            {user
              ? `${user.email} • Role: ${user.role}`
              : 'You are browsing as a guest. Create an account to keep your history across devices.'}
          </p>
        </div>
        <Link
          href="/start"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950"
        >
          <Sparkles className="h-4 w-4" />
          {dict.nav.start}
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass-surface rounded-2xl p-5">
          <History className="h-5 w-5 text-amber-500" />
          <p className="mt-2 text-2xl font-bold">{counts.sessions}</p>
          <p className="text-xs text-slate-500">Ritual Experiences</p>
        </div>
        <div className="glass-surface rounded-2xl p-5">
          <Film className="h-5 w-5 text-amber-500" />
          <p className="mt-2 text-2xl font-bold">{counts.videos}</p>
          <p className="text-xs text-slate-500">Generated MP4 Videos</p>
        </div>
        <div className="glass-surface rounded-2xl p-5">
          <Link2 className="h-5 w-5 text-amber-500" />
          <p className="mt-2 text-2xl font-bold">{counts.shares}</p>
          <p className="text-xs text-slate-500">Share Links Created</p>
        </div>
      </div>

      <div className="glass-surface flex flex-wrap gap-3 rounded-2xl p-6">
        <Link
          href="/history"
          className="rounded-xl border border-amber-500/30 px-4 py-2.5 text-sm font-semibold hover:bg-amber-500/10"
        >
          View Experience & Video History
        </Link>
        <Link
          href="/preferences"
          className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold dark:border-slate-700"
        >
          Manage Language & Voice
        </Link>
        {user && (
          <button
            type="button"
            disabled={deleting}
            onClick={() => void handleDeleteAccount()}
            className="ms-auto inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 px-4 py-2.5 text-sm font-semibold text-rose-500 hover:bg-rose-500/10"
          >
            <Trash2 className="h-4 w-4" />
            {deleting ? 'Deleting...' : 'Delete Account & Data'}
          </button>
        )}
      </div>
    </div>
  );
}
