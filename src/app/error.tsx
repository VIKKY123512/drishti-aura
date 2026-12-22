'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="glass-surface mx-auto max-w-lg rounded-3xl p-12 text-center">
      <h1 className="text-2xl font-bold text-rose-500">Something Went Wrong</h1>
      <p className="mt-2 text-sm text-slate-500">
        An unexpected error occurred. No internal details were exposed, and your session remains safe.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950"
      >
        Try Again
      </button>
    </div>
  );
}
