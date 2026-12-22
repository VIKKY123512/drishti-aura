'use client';
import { apiFetch, apiUrl } from '@/lib/api';

import React, { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import {
  Check,
  Copy,
  Download,
  RefreshCw,
  Share2,
  Send,
  MessageCircle,
  Lock,
  Unlock,
  Trash2,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProviders';

interface VideoData {
  id: string;
  sessionId: string;
  languageCode: string;
  aspectRatio: '9:16' | '16:9' | '1:1';
  status: 'QUEUED' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'EXPIRED';
  progress: number;
  fileSizeBytes?: number | null;
  durationSec?: number | null;
  errorMessage?: string | null;
  expiresAt: string;
}

interface ShareLink {
  token: string;
  isPublic: boolean;
  isRevoked: boolean;
  expiresAt?: string | null;
}

export default function VideoPreviewPage() {
  const params = useParams<{ videoId: string }>();
  const { dict } = useApp();
  const [video, setVideo] = useState<VideoData | null>(null);
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [share, setShare] = useState<ShareLink | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadVideo = useCallback(async () => {
    const res = await apiFetch(`/api/videos/${params.videoId}`, { cache: 'no-store' });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Video not found');
      return;
    }
    setVideo(data.video);
    setStreamUrl(data.signedStreamUrl ? apiUrl(data.signedStreamUrl) : null);
    setDownloadUrl(data.signedDownloadUrl ? apiUrl(data.signedDownloadUrl) : null);
  }, [params.videoId]);

  useEffect(() => {
    void loadVideo();
  }, [loadVideo]);

  useEffect(() => {
    if (!video || (video.status !== 'QUEUED' && video.status !== 'PROCESSING')) {
      return;
    }
    const id = setInterval(() => {
      void loadVideo();
    }, 1500);
    return () => clearInterval(id);
  }, [video, loadVideo]);

  const ensureShareLink = async (): Promise<string | null> => {
    if (share && !share.isRevoked) {
      return `${window.location.origin}/share/${share.token}`;
    }
    const res = await apiFetch('/api/shares', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoId: params.videoId, expiresInHours: 72 }),
    });
    const data = await res.json();
    if (res.ok && data.share) {
      setShare(data.share);
      return `${window.location.origin}/share/${data.share.token}`;
    }
    return null;
  };

  const handleCopyLink = async () => {
    const url = await ensureShareLink();
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsApp = async () => {
    const url = await ensureShareLink();
    if (!url) return;
    const text = encodeURIComponent(
      `Warm blessings! View my personalized Naa Bangaram Meedha Drishti Povali !! cultural keepsake video: ${url}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleTelegram = async () => {
    const url = await ensureShareLink();
    if (!url) return;
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(
        'View my personalized Naa Bangaram Meedha Drishti Povali !! keepsake video'
      )}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleNativeShare = async () => {
    const url = await ensureShareLink();
    if (!url) return;
    if (navigator.share) {
      await navigator.share({
        title: 'Naa Bangaram Meedha Drishti Povali !! Keepsake Video',
        text: 'View my personalized digital Drishti cultural keepsake video.',
        url,
      });
    } else {
      await handleCopyLink();
    }
  };

  const handleRetry = async () => {
    await apiFetch(`/api/videos/${params.videoId}`, { method: 'POST' });
    void loadVideo();
  };

  const togglePublic = async () => {
    if (!share) return;
    const res = await apiFetch(`/api/shares/${share.token}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isPublic: !share.isPublic }),
    });
    const data = await res.json();
    if (res.ok) setShare(data.share);
  };

  const revokeShare = async () => {
    if (!share) return;
    const res = await apiFetch(`/api/shares/${share.token}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isRevoked: true }),
    });
    const data = await res.json();
    if (res.ok) setShare(data.share);
  };

  if (error) {
    return (
      <div className="glass-surface mx-auto max-w-lg rounded-2xl p-8 text-center">
        <p className="text-rose-500">{error}</p>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">{dict.video.title}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Format: {video.aspectRatio} • Stored temporarily until{' '}
            {new Date(video.expiresAt).toLocaleString()}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void handleRetry()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-medium dark:border-slate-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {dict.video.regenerate}
        </button>
      </div>

      <div className="glass-surface rounded-3xl p-6">
        {(video.status === 'QUEUED' || video.status === 'PROCESSING') && (
          <div className="py-16 text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
            <p className="mt-4 font-semibold">{dict.video.rendering}</p>
            <div className="mx-auto mt-4 h-2.5 max-w-md overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 transition-all"
                style={{ width: `${Math.max(15, video.progress)}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">{video.progress}%</p>
          </div>
        )}

        {video.status === 'FAILED' && (
          <div className="py-12 text-center">
            <p className="text-rose-500">{dict.video.failed}</p>
            {video.errorMessage && (
              <p className="mt-2 text-xs text-slate-500">{video.errorMessage}</p>
            )}
            <button
              type="button"
              onClick={() => void handleRetry()}
              className="mt-4 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
            >
              {dict.video.retry}
            </button>
          </div>
        )}

        {video.status === 'COMPLETED' && streamUrl && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex items-center justify-center rounded-2xl bg-black p-2">
              <video
                src={streamUrl}
                controls
                playsInline
                className="max-h-[480px] w-full rounded-xl"
              />
            </div>

            <div className="flex flex-col justify-between space-y-5">
              <div>
                <p className="text-sm font-medium text-emerald-500">{dict.video.ready}</p>
                <p className="mt-1 text-xs text-slate-500">
                  MP4 (H.264/AAC) •{' '}
                  {video.fileSizeBytes
                    ? `${(video.fileSizeBytes / 1024).toFixed(1)} KB`
                    : 'Ready'}{' '}
                  • {video.durationSec ?? 8}s
                </p>
              </div>

              <div className="space-y-2.5">
                {downloadUrl && (
                  <a
                    href={downloadUrl}
                    download={`Naa Bangaram Meedha Drishti Povali !!-${video.id}.mp4`}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 py-3 text-sm font-bold text-slate-950 shadow-md"
                  >
                    <Download className="h-4 w-4" />
                    {dict.video.download}
                  </a>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => void handleWhatsApp()}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleTelegram()}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-sky-600 py-2.5 text-xs font-semibold text-white hover:bg-sky-500"
                  >
                    <Send className="h-4 w-4" />
                    Telegram
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => void handleCopyLink()}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 py-2.5 text-xs font-semibold dark:border-slate-700"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'Link Copied!' : dict.video.copyLink}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleNativeShare()}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-amber-500/40 py-2.5 text-xs font-semibold text-amber-600 dark:text-amber-300"
                  >
                    <Share2 className="h-4 w-4" />
                    {dict.video.shareNative}
                  </button>
                </div>
              </div>

              {share && (
                <div className="rounded-2xl border border-slate-200 p-3.5 text-xs dark:border-slate-800">
                  <p className="font-semibold">Share Link Privacy Controls</p>
                  <p className="mt-1 truncate text-slate-500">
                    /share/{share.token} {share.isRevoked ? '(Revoked)' : share.isPublic ? '(Public)' : '(Private)'}
                  </p>
                  {!share.isRevoked && (
                    <div className="mt-2.5 flex gap-2">
                      <button
                        type="button"
                        onClick={() => void togglePublic()}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 dark:border-slate-700"
                      >
                        {share.isPublic ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                        {share.isPublic ? 'Make Private' : 'Make Public'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void revokeShare()}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-400/40 px-2.5 py-1.5 text-rose-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {dict.share.revoke}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
