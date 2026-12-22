'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Globe2,
  Lock,
  Mic,
  Share2,
  Sparkles,
  Video,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';
import { SUPPORTED_LANGUAGES } from '@/i18n/config';

const FAQS = [
  {
    q: 'Is Naa Bangaram Meedha Drishti Povali !! a scientific or diagnostic service?',
    a: 'No. Naa Bangaram Meedha Drishti Povali !! is honestly presented as a cultural, spiritual, and entertainment experience inspired by traditional Drishti / Nazar customs. It never claims to scientifically detect, measure, or guarantee removal of supernatural effects.',
  },
  {
    q: 'Do I need an account to start?',
    a: 'No. You can experience the full guided ritual, generate a personalized MP4 video, download it, and share it right away as a guest. Creating an account lets you save history and manage share links across devices.',
  },
  {
    q: 'What video formats can I download?',
    a: 'Our server renders real H.264/AAC MP4 videos optimized for Android Chrome and iOS Safari in 9:16 vertical (WhatsApp Status, Reels, Shorts), 16:9 landscape, and 1:1 square formats.',
  },
  {
    q: 'How is my privacy protected if I upload an optional decorative photo?',
    a: 'Photo upload is completely optional, strictly decorative, requires explicit consent, is never analyzed for identity or spiritual attributes, and is automatically deleted after 24 hours.',
  },
];

export default function HomePage() {
  const { dict, setLanguage, language } = useApp();

  return (
    <div className="space-y-20 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/20 bg-gradient-to-br from-slate-950 via-[#111538] to-[#1e1036] px-6 py-16 text-white shadow-2xl sm:px-12 sm:py-24">
        <div className="pointer-events-none absolute -end-20 -top-20 h-72 w-72 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -start-16 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-300"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {dict.hero.badge}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl"
          >
            {dict.hero.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {dict.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/start"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:scale-[1.02]"
            >
              {dict.hero.ctaPrimary}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/preferences"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
            >
              <Mic className="h-4 w-4 text-amber-300" />
              {dict.hero.ctaSecondary}
            </Link>
          </motion.div>

          <p className="mx-auto mt-8 max-w-xl text-xs text-slate-400">
            {dict.hero.disclaimer}
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section>
        <h2 className="text-center text-2xl font-bold sm:text-3xl">How It Works</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01',
              title: 'Choose Language & Voice',
              desc: 'Pick from 14 languages including Telugu, Hindi, Tamil, Arabic, and Urdu with male or female narration.',
            },
            {
              step: '02',
              title: 'Personalize Your Ritual',
              desc: 'Add a first name or family dedication and choose a celestial or temple-lamp theme.',
            },
            {
              step: '03',
              title: 'Experience Guided Animation',
              desc: 'Watch ornamental mandalas, protective light rings, and glowing lamps with synchronized captions.',
            },
            {
              step: '04',
              title: 'Download & Share MP4',
              desc: 'Generate a real H.264 MP4 video in 9:16, 16:9, or 1:1 and share effortlessly on WhatsApp or Telegram.',
            },
          ].map((item) => (
            <div key={item.step} className="glass-surface rounded-2xl p-6">
              <span className="text-xs font-bold tracking-widest text-amber-500">
                STEP {item.step}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Globe2,
            title: '14 Languages & Full RTL',
            desc: 'Culturally natural UI, ritual narration, and video captions with native right-to-left layout for Arabic and Urdu.',
          },
          {
            icon: Video,
            title: 'Real Server-Rendered MP4s',
            desc: 'Actual H.264/AAC MP4 files rendered asynchronously with mobile fast-start encoding, signed downloads, and automatic retention cleanup.',
          },
          {
            icon: Share2,
            title: 'WhatsApp, Telegram & Native Share',
            desc: 'Privacy-first share links with public/private toggles, link expiration, one-click revocation, and Open Graph previews.',
          },
          {
            icon: Mic,
            title: 'Provider-Independent TTS',
            desc: 'Modular narration supporting Google Cloud TTS, Azure AI Speech, Amazon Polly, and honest Browser SpeechSynthesis fallback.',
          },
          {
            icon: Download,
            title: 'Mobile-First Performance',
            desc: 'Built for smooth playback on Android Chrome and iOS Safari with touch-friendly controls and reduced-motion accessibility.',
          },
          {
            icon: Lock,
            title: 'Privacy & Security First',
            desc: 'HttpOnly signed cookies, rate-limited APIs, strict upload validation, and one-click account & data deletion.',
          },
        ].map((f) => (
          <div key={f.title} className="glass-surface rounded-2xl p-6">
            <f.icon className="h-6 w-6 text-amber-500" />
            <h3 className="mt-3 text-base font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Supported Languages Interactive Strip */}
      <section className="glass-surface rounded-3xl p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold">14 Supported Languages</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Select any language to immediately switch the interface and narration script.
            </p>
          </div>
          <Link
            href="/preferences"
            className="text-sm font-semibold text-amber-600 hover:underline dark:text-amber-300"
          >
            Test Voice Narration →
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {SUPPORTED_LANGUAGES.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLanguage(l.code)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                language === l.code
                  ? 'border-amber-400 bg-amber-400/20 text-amber-700 dark:text-amber-200'
                  : 'border-slate-200 hover:border-amber-400/50 dark:border-slate-800'
              }`}
            >
              {l.nativeName}{' '}
              <span className="text-xs opacity-70">({l.name})</span>
            </button>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl font-bold">Frequently Asked Questions</h2>
        <div className="mt-6 space-y-4">
          {FAQS.map((item) => (
            <div key={item.q} className="glass-surface rounded-2xl p-5">
              <h3 className="font-semibold">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
