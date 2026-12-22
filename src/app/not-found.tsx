import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="glass-surface mx-auto max-w-lg rounded-3xl p-12 text-center">
      <p className="text-5xl font-bold text-amber-500">404</p>
      <h1 className="mt-3 text-2xl font-bold">Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-500">
        The sanctuary page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950"
      >
        Return Home
      </Link>
    </div>
  );
}
