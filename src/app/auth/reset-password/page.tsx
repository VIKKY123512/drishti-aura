'use client';
import { apiFetch } from '@/lib/api';

import React, { useState } from 'react';
import Link from 'next/link';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await apiFetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="glass-surface rounded-3xl p-8">
        <h1 className="text-2xl font-bold">Reset Password</h1>
        <p className="mt-1 text-xs text-slate-500">
          Enter your email to request a password reset token.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {message && (
            <p className="rounded-xl bg-amber-500/10 p-3 text-xs text-amber-600 dark:text-amber-300">
              {message}
            </p>
          )}
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950"
          >
            {loading ? 'Submitting...' : 'Request Reset'}
          </button>
        </form>

        <p className="mt-5 text-center text-xs">
          <Link href="/auth/login" className="text-amber-500 hover:underline">
            Back to Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
