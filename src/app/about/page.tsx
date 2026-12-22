import React from 'react';
import Link from 'next/link';

export const metadata = { title: 'About Naa Bangaram Meedha Drishti Povali !!' };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">About Naa Bangaram Meedha Drishti Povali !!</h1>
      <div className="glass-surface space-y-4 rounded-3xl p-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          <strong>Naa Bangaram Meedha Drishti Povali !!</strong> brings the warmth of traditional Drishti (దిష్టి) and Nazar
          cultural customs into a serene, modern digital experience accessible in 14 languages.
        </p>
        <p>
          Whether you are far from family, celebrating a milestone, or simply seeking a peaceful
          moment of mindfulness, Naa Bangaram Meedha Drishti Povali !! pairs calming geometric animations with natural
          multilingual voice narration and downloadable MP4 keepsake videos.
        </p>
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs">
          <strong>Transparency Statement:</strong> Naa Bangaram Meedha Drishti Povali !! is a cultural, spiritual, and
          entertainment experience. It does not scientifically detect, diagnose, measure, or
          guarantee removal of supernatural evil-eye effects, and it never analyzes photos for
          spiritual or emotional attributes.
        </div>
        <Link
          href="/start"
          className="inline-block rounded-xl bg-amber-500 px-5 py-2.5 text-xs font-bold text-slate-950"
        >
          Begin a Digital Drishti
        </Link>
      </div>
    </div>
  );
}
