import React from 'react';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">Privacy Policy</h1>
      <div className="glass-surface space-y-4 rounded-3xl p-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
        <p>
          We practice strict data minimization. You may use Naa Bangaram Meedha Drishti Povali !! as a guest without
          creating an account.
        </p>
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          1. Optional Decorative Photos
        </h2>
        <p>
          Uploading a photo is completely optional and strictly decorative. We require explicit
          consent before upload, never perform facial recognition, emotion inference, or spiritual
          assessment, never use uploaded photos for AI model training, and automatically delete
          uploaded photos within 24 hours.
        </p>
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          2. Temporary Video Retention & Sharing
        </h2>
        <p>
          Generated MP4 videos are stored in private storage for 72 hours by default and accessed
          through short-lived signed URLs. Shared links only become public when you explicitly
          create one and never reveal your email address or private account details. You can
          revoke or delete shared links at any time.
        </p>
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          3. Account & Data Deletion
        </h2>
        <p>
          Registered users can permanently delete their account, preferences, ritual history, and
          generated videos at any time from the Dashboard.
        </p>
      </div>
    </div>
  );
}
