'use client';
import { apiFetch } from '@/lib/api';

import React, { useEffect, useState } from 'react';
import { Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface AdminPayload {
  analytics: {
    totalUsers: number;
    guestSessions: number;
    totalRituals: number;
    completedRituals: number;
    totalVideos: number;
    completedVideos: number;
    failedVideos: number;
    queuedVideos: number;
    totalDownloads: number;
    totalStorageBytes: number;
    languageUsage: Record<string, number>;
    voiceUsage: Record<string, number>;
    openReports: { id: string; shareToken: string; reason: string }[];
    recentErrors: { id: string; source: string; message: string; createdAt: string }[];
    settings: {
      maintenanceMode?: boolean;
      videoRetentionHours?: number;
      videoBrandText?: string;
    };
  };
  ttsProviders: { provider: string; label: string; configured: boolean; active: boolean }[];
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<AdminPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = async () => {
    const res = await apiFetch('/api/admin/overview', { cache: 'no-store' });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || 'Admin access denied.');
      return;
    }
    setData(json);
  };

  useEffect(() => {
    void load();
  }, []);

  const toggleMaintenance = async () => {
    if (!data) return;
    const next = !data.analytics.settings.maintenanceMode;
    const res = await apiFetch('/api/admin/overview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'update_settings',
        settings: { maintenanceMode: next },
      }),
    });
    if (res.ok) {
      setNotice(`Maintenance mode ${next ? 'enabled' : 'disabled'}.`);
      void load();
    }
  };

  if (error) {
    return (
      <div className="glass-surface mx-auto max-w-lg rounded-3xl p-10 text-center">
        <Shield className="mx-auto h-10 w-10 text-rose-500" />
        <h1 className="mt-3 text-xl font-bold">Protected Admin Area</h1>
        <p className="mt-2 text-sm text-slate-500">{error}</p>
      </div>
    );
  }

  if (!data) {
    return <div className="py-16 text-center text-sm">Loading admin analytics...</div>;
  }

  const a = data.analytics;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Admin Operations Console</h1>
          <p className="text-xs text-slate-500">
            Role-based analytics, TTS & render queue health, storage, and moderation.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void toggleMaintenance()}
          className="rounded-xl border border-amber-500/40 px-4 py-2 text-xs font-semibold hover:bg-amber-500/10"
        >
          Maintenance Mode: {a.settings.maintenanceMode ? 'ON' : 'OFF'}
        </button>
      </div>

      {notice && (
        <p className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-3 text-xs text-emerald-500">
          <CheckCircle2 className="h-4 w-4" />
          {notice}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Registered Users', value: a.totalUsers },
          { label: 'Guest Sessions', value: a.guestSessions },
          { label: 'Completed Rituals', value: `${a.completedRituals} / ${a.totalRituals}` },
          { label: 'MP4 Videos (Failed)', value: `${a.completedVideos} (${a.failedVideos})` },
          { label: 'Render Queue', value: a.queuedVideos },
          { label: 'Downloads', value: a.totalDownloads },
          {
            label: 'Storage Used',
            value: `${(a.totalStorageBytes / (1024 * 1024)).toFixed(2)} MB`,
          },
          { label: 'Open Reports', value: a.openReports.length },
        ].map((card) => (
          <div key={card.label} className="glass-surface rounded-2xl p-5">
            <p className="text-xs text-slate-500">{card.label}</p>
            <p className="mt-1.5 text-2xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-surface rounded-2xl p-6">
          <h2 className="font-semibold">TTS Provider Health</h2>
          <div className="mt-3 space-y-2 text-xs">
            {data.ttsProviders.map((p) => (
              <div key={p.provider} className="flex justify-between border-b border-slate-200/40 pb-2 dark:border-slate-800">
                <span>{p.label}</span>
                <span className={p.active ? 'font-bold text-emerald-500' : 'text-slate-500'}>
                  {p.active ? 'ACTIVE' : p.configured ? 'Configured' : 'Unconfigured'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-surface rounded-2xl p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Recent Application Errors
          </h2>
          {a.recentErrors.length === 0 ? (
            <p className="mt-3 text-xs text-slate-500">No recent errors logged.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-xs">
              {a.recentErrors.slice(0, 6).map((err) => (
                <li key={err.id} className="rounded-lg bg-rose-500/10 p-2 text-rose-400">
                  <strong>[{err.source}]</strong> {err.message}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
