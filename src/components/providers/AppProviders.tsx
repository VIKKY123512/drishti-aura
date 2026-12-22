'use client';
import { apiFetch } from '@/lib/api';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_LANGUAGE,
  detectBrowserLanguage,
  getLanguageMeta,
  isSupportedLanguage,
  type LanguageCode,
  type LanguageMeta,
} from '@/i18n/config';
import { getDictionary, type LocaleDictionary } from '@/i18n';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: 'USER' | 'MODERATOR' | 'ADMIN';
  createdAt?: string;
}

interface AppContextValue {
  language: LanguageCode;
  languageMeta: LanguageMeta;
  dict: LocaleDictionary;
  setLanguage: (code: LanguageCode) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  voiceGender: 'female' | 'male';
  setVoiceGender: (g: 'female' | 'male') => void;
  narrationRate: number;
  setNarrationRate: (r: number) => void;
  narrationVolume: number;
  setNarrationVolume: (v: number) => void;
  user: AuthUser | null;
  authLoading: boolean;
  refreshAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [voiceGender, setVoiceGender] = useState<'female' | 'male'>('female');
  const [narrationRate, setNarrationRate] = useState(0.95);
  const [narrationVolume, setNarrationVolume] = useState(0.9);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const savedLang = localStorage.getItem('drishti_lang');
    if (savedLang && isSupportedLanguage(savedLang)) {
      setLanguageState(savedLang);
    } else {
      setLanguageState('te');
    }

    const savedTheme = localStorage.getItem('drishti_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
    }

    const savedGender = localStorage.getItem('drishti_voice_gender');
    if (savedGender === 'male' || savedGender === 'female') {
      setVoiceGender(savedGender);
    }
  }, []);

  useEffect(() => {
    const meta = getLanguageMeta(language);
    document.documentElement.lang = meta.bcp47;
    document.documentElement.dir = meta.dir;
    localStorage.setItem('drishti_lang', language);
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('drishti_theme', theme);
  }, [theme]);

  const refreshAuth = useCallback(async () => {
    try {
      const res = await apiFetch('/api/auth/me', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user ?? null);
        if (data.preferences?.languageCode && isSupportedLanguage(data.preferences.languageCode)) {
          setLanguageState(data.preferences.languageCode);
        }
        if (data.preferences?.voiceGender) {
          setVoiceGender(data.preferences.voiceGender);
        }
      }
    } catch {
      // Ignore network errors on initial check
    } finally {
      setAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAuth();
  }, [refreshAuth]);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
    localStorage.setItem('drishti_lang', code);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleSetVoiceGender = useCallback((g: 'female' | 'male') => {
    setVoiceGender(g);
    localStorage.setItem('drishti_voice_gender', g);
  }, []);

  const logout = useCallback(async () => {
    await apiFetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      languageMeta: getLanguageMeta(language),
      dict: getDictionary(language),
      setLanguage,
      theme,
      toggleTheme,
      voiceGender,
      setVoiceGender: handleSetVoiceGender,
      narrationRate,
      setNarrationRate,
      narrationVolume,
      setNarrationVolume,
      user,
      authLoading,
      refreshAuth,
      logout,
    }),
    [
      language,
      setLanguage,
      theme,
      toggleTheme,
      voiceGender,
      handleSetVoiceGender,
      narrationRate,
      narrationVolume,
      user,
      authLoading,
      refreshAuth,
      logout,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProviders');
  return ctx;
}
