import React from 'react';

export const metadata = { title: 'Terms & Conditions' };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">Terms & Conditions</h1>
      <div className="glass-surface space-y-4 rounded-3xl p-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          By using Naa Bangaram Meedha Drishti Povali !!, you acknowledge that this platform is provided solely for
          cultural, spiritual, mindfulness, and entertainment purposes.
        </p>
        <p>
          Naa Bangaram Meedha Drishti Povali !! makes no medical, psychological, diagnostic, scientific, or supernatural
          guarantees. Do not use this service as a substitute for medical, mental health, or
          professional care.
        </p>
        <p>
          Users must not upload unlawful, abusive, or non-consensual third-party media. Shared
          links reported for abuse may be reviewed and disabled by administrators.
        </p>
      </div>
    </div>
  );
}
