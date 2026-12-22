'use client';
import { apiFetch } from '@/lib/api';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/components/providers/AppProviders';

export default function LoginPage() {
  const router = useRouter();
  const { refreshAuth, dict } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Sign-in failed.');
      setLoading(false);
      return;
    }
    await refreshAuth();
    router.push('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="glass-surface rounded-3xl p-8">
        <h1 className="text-2xl font-bold">{dict.nav.login}</h1>
        <p className="mt-1 text-xs text-slate-500">
          Access your saved rituals, videos, and share links.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error && (
            <p className="rounded-xl bg-rose-500/10 p-3 text-xs text-rose-500">
              {error}
            </p>
          )}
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
            <label className="block text-xs font-semibold">Password</label>
            <input
              type="password"
              required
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
            {loading ? 'Signing in...' : dict.nav.login}
          </button>
        </form>

        <div className="mt-5 flex justify-between text-xs text-slate-500">
          <Link href="/auth/register" className="text-amber-500 hover:underline">
            {dict.nav.register}
          </Link>
          <Link href="/auth/reset-password" className="hover:underline">
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
}
