'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '../providers/AppProviders';

export function Footer() {
  const { dict } = useApp();

  return (
    <footer className="border-t border-amber-500/15 bg-slate-50/80 py-10 text-sm text-slate-600 dark:bg-[#050814] dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="text-base font-bold text-slate-900 dark:text-white">
              {dict.brand}
            </p>
            <p className="mt-2 max-w-md text-xs leading-relaxed">
              {dict.hero.disclaimer}
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-slate-200">
              Platform
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              <li><Link href="/start" className="hover:text-amber-500">{dict.nav.start}</Link></li>
              <li><Link href="/preferences" className="hover:text-amber-500">{dict.nav.preferences}</Link></li>
              <li><Link href="/history" className="hover:text-amber-500">{dict.nav.history}</Link></li>
              <li><Link href="/about" className="hover:text-amber-500">{dict.nav.about}</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-900 dark:text-slate-200">
              Legal & Support
            </p>
            <ul className="mt-2.5 space-y-1.5 text-xs">
              <li><Link href="/privacy" className="hover:text-amber-500">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-amber-500">Terms & Conditions</Link></li>
              <li><Link href="/contact" className="hover:text-amber-500">{dict.nav.contact}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-amber-500/10 pt-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {dict.brand}. {dict.footer.rights}</p>
          <p>{dict.footer.culturalNotice}</p>
        </div>
      </div>
    </footer>
  );
}
