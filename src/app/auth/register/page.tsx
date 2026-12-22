'use client';
import { apiFetch } from '@/lib/api';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/components/providers/AppProviders';

export default function RegisterPage() {
  const router = useRouter();
  const { refreshAuth, dict } = useApp();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await apiFetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ displayName, email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Registration failed.');
      setLoading(false);
      return;
    }
    await refreshAuth();
    router.push('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="glass-surface rounded-3xl p-8">
        <h1 className="text-2xl font-bold">{dict.nav.register}</h1>
        <p className="mt-1 text-xs text-slate-500">
          Save your language preferences, ritual history, and share links.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <p className="rounded-xl bg-rose-500/10 p-3 text-xs text-rose-500">
              {error}
            </p>
          )}
          <div>
            <label className="block text-xs font-semibold">Full Name</label>
            <input
              type="text"
              required
              minLength={2}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold">Password (8+ characters)</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 py-3 text-sm font-bold text-slate-950 disabled:opacity-60"
          >
            {loading ? 'Creating account...' : dict.nav.register}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-slate-500">
          Already have an account?{' '}
          <Link href="/auth/login" className="text-amber-500 hover:underline">
            {dict.nav.login}
          </Link>
        </p>
      </div>
    </div>
  );
}
