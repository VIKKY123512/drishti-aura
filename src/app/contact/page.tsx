'use client';
import { apiFetch } from '@/lib/api';

import React, { useState } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    const res = await apiFetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message }),
    });
    const data = await res.json();
    if (res.ok) {
      setStatus({ type: 'ok', text: 'Message received. Our support team will respond shortly.' });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } else {
      setStatus({ type: 'err', text: data.error || 'Could not submit message.' });
    }
    setSending(false);
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <h1 className="text-3xl font-bold">Contact & Support</h1>
      <form onSubmit={handleSubmit} className="glass-surface space-y-4 rounded-3xl p-8">
        {status && (
          <p
            className={`rounded-xl p-3 text-xs ${
              status.type === 'ok'
                ? 'bg-emerald-500/10 text-emerald-500'
                : 'bg-rose-500/10 text-rose-500'
            }`}
          >
            {status.text}
          </p>
        )}
        <input
          type="text"
          required
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <input
          type="email"
          required
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <input
          type="text"
          required
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <textarea
          required
          minLength={10}
          rows={5}
          placeholder="How can we help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-900"
        />
        <button
          type="submit"
          disabled={sending}
          className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold text-slate-950"
        >
          {sending ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
