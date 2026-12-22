'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Globe, Menu, Moon, Sparkles, Sun, User, X, Shield } from 'lucide-react';
import { useApp } from '../providers/AppProviders';
import { SUPPORTED_LANGUAGES, type LanguageCode } from '@/i18n/config';

export function Navbar() {
  const { language, setLanguage, dict, theme, toggleTheme, user, logout } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-amber-500/15 bg-white/80 backdrop-blur-xl dark:bg-[#060918]/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-purple-700 text-white shadow-md shadow-amber-500/20">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <span className="block text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {dict.brand}
            </span>
            <span className="hidden text-[11px] text-amber-600 dark:text-amber-300/80 sm:block">
              {dict.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-5 text-sm font-medium md:flex">
          <Link href="/start" className="text-slate-700 hover:text-amber-600 dark:text-slate-200 dark:hover:text-amber-300">
            {dict.nav.start}
          </Link>
          <Link href="/preferences" className="text-slate-700 hover:text-amber-600 dark:text-slate-200 dark:hover:text-amber-300">
            {dict.nav.preferences}
          </Link>
          <Link href="/history" className="text-slate-700 hover:text-amber-600 dark:text-slate-200 dark:hover:text-amber-300">
            {dict.nav.history}
          </Link>
          <Link href="/about" className="text-slate-700 hover:text-amber-600 dark:text-slate-200 dark:hover:text-amber-300">
            {dict.nav.about}
          </Link>
          {user?.role === 'ADMIN' && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-300"
            >
              <Shield className="h-4 w-4" />
              {dict.nav.admin}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute start-2.5 h-4 w-4 text-amber-500" />
            <select
              aria-label="Select language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="rounded-lg border border-amber-500/25 bg-white/80 py-1.5 pe-2 ps-8 text-xs font-medium text-slate-800 outline-none focus:border-amber-400 dark:bg-slate-900/90 dark:text-slate-100"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeName} ({l.name})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:border-amber-400 dark:border-slate-800 dark:text-amber-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/30 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-amber-500/10 dark:text-amber-200"
              >
                <User className="h-3.5 w-3.5" />
                {user.displayName}
              </Link>
              <button
                type="button"
                onClick={() => void logout()}
                className="rounded-lg px-2.5 py-1.5 text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                {dict.nav.logout}
              </button>
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="hidden rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-sm hover:opacity-95 sm:inline-block"
            >
              {dict.nav.login}
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="rounded-lg p-2 text-slate-700 dark:text-slate-200 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-amber-500/15 bg-white px-4 py-3 dark:bg-[#080d22] md:hidden">
          <div className="flex flex-col gap-2.5 text-sm font-medium">
            <Link href="/start" onClick={() => setMobileOpen(false)}>{dict.nav.start}</Link>
            <Link href="/preferences" onClick={() => setMobileOpen(false)}>{dict.nav.preferences}</Link>
            <Link href="/history" onClick={() => setMobileOpen(false)}>{dict.nav.history}</Link>
            <Link href="/dashboard" onClick={() => setMobileOpen(false)}>{dict.nav.dashboard}</Link>
            <Link href="/about" onClick={() => setMobileOpen(false)}>{dict.nav.about}</Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)}>{dict.nav.contact}</Link>
            {user?.role === 'ADMIN' && (
              <Link href="/admin" onClick={() => setMobileOpen(false)} className="text-amber-500">
                {dict.nav.admin}
              </Link>
            )}
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  void logout();
                }}
                className="text-start text-rose-500"
              >
                {dict.nav.logout}
              </button>
            ) : (
              <Link href="/auth/login" onClick={() => setMobileOpen(false)} className="text-amber-500">
                {dict.nav.login}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
