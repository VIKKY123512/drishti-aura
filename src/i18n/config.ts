export type LanguageCode =
  | 'en'
  | 'te'
  | 'hi'
  | 'ta'
  | 'kn'
  | 'ml'
  | 'bn'
  | 'mr'
  | 'gu'
  | 'pa'
  | 'ur'
  | 'ar'
  | 'es'
  | 'fr';

export interface LanguageMeta {
  code: LanguageCode;
  name: string;
  nativeName: string;
  bcp47: string;
  dir: 'ltr' | 'rtl';
  googleVoiceFemale: string;
  googleVoiceMale: string;
  azureVoiceFemale: string;
  azureVoiceMale: string;
  pollyVoiceFemale: string;
  pollyVoiceMale: string;
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    bcp47: 'en-IN',
    dir: 'ltr',
    googleVoiceFemale: 'en-IN-Neural2-A',
    googleVoiceMale: 'en-IN-Neural2-B',
    azureVoiceFemale: 'en-IN-NeerjaNeural',
    azureVoiceMale: 'en-IN-PrabhatNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Matthew',
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    bcp47: 'te-IN',
    dir: 'ltr',
    googleVoiceFemale: 'te-IN-Standard-A',
    googleVoiceMale: 'te-IN-Standard-B',
    azureVoiceFemale: 'te-IN-ShrutiNeural',
    azureVoiceMale: 'te-IN-MohanNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Kajal',
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    bcp47: 'hi-IN',
    dir: 'ltr',
    googleVoiceFemale: 'hi-IN-Neural2-A',
    googleVoiceMale: 'hi-IN-Neural2-B',
    azureVoiceFemale: 'hi-IN-SwaraNeural',
    azureVoiceMale: 'hi-IN-MadhurNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Aditi',
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    bcp47: 'ta-IN',
    dir: 'ltr',
    googleVoiceFemale: 'ta-IN-Wavenet-A',
    googleVoiceMale: 'ta-IN-Wavenet-B',
    azureVoiceFemale: 'ta-IN-PallaviNeural',
    azureVoiceMale: 'ta-IN-ValluvarNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Kajal',
  },
  {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    bcp47: 'kn-IN',
    dir: 'ltr',
    googleVoiceFemale: 'kn-IN-Wavenet-A',
    googleVoiceMale: 'kn-IN-Wavenet-B',
    azureVoiceFemale: 'kn-IN-SapnaNeural',
    azureVoiceMale: 'kn-IN-GaganNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Kajal',
  },
  {
    code: 'ml',
    name: 'Malayalam',
    nativeName: 'മലയാളം',
    bcp47: 'ml-IN',
    dir: 'ltr',
    googleVoiceFemale: 'ml-IN-Wavenet-A',
    googleVoiceMale: 'ml-IN-Wavenet-B',
    azureVoiceFemale: 'ml-IN-SobhanaNeural',
    azureVoiceMale: 'ml-IN-MidhunNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Kajal',
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    bcp47: 'bn-IN',
    dir: 'ltr',
    googleVoiceFemale: 'bn-IN-Wavenet-A',
    googleVoiceMale: 'bn-IN-Wavenet-B',
    azureVoiceFemale: 'bn-IN-TanishaaNeural',
    azureVoiceMale: 'bn-IN-BashkarNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Kajal',
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    bcp47: 'mr-IN',
    dir: 'ltr',
    googleVoiceFemale: 'mr-IN-Wavenet-A',
    googleVoiceMale: 'mr-IN-Wavenet-B',
    azureVoiceFemale: 'mr-IN-AarohiNeural',
    azureVoiceMale: 'mr-IN-ManoharNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Kajal',
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    bcp47: 'gu-IN',
    dir: 'ltr',
    googleVoiceFemale: 'gu-IN-Wavenet-A',
    googleVoiceMale: 'gu-IN-Wavenet-B',
    azureVoiceFemale: 'gu-IN-DhwaniNeural',
    azureVoiceMale: 'gu-IN-NiranjanNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Kajal',
  },
  {
    code: 'pa',
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    bcp47: 'pa-IN',
    dir: 'ltr',
    googleVoiceFemale: 'pa-IN-Wavenet-A',
    googleVoiceMale: 'pa-IN-Wavenet-B',
    azureVoiceFemale: 'pa-IN-OjasNeural',
    azureVoiceMale: 'pa-IN-VaaniNeural',
    pollyVoiceFemale: 'Kajal',
    pollyVoiceMale: 'Kajal',
  },
  {
    code: 'ur',
    name: 'Urdu',
    nativeName: 'اردو',
    bcp47: 'ur-IN',
    dir: 'rtl',
    googleVoiceFemale: 'ur-IN-Standard-A',
    googleVoiceMale: 'ur-IN-Standard-B',
    azureVoiceFemale: 'ur-IN-GulNeural',
    azureVoiceMale: 'ur-IN-SalmanNeural',
    pollyVoiceFemale: 'Zeina',
    pollyVoiceMale: 'Zeina',
  },
  {
    code: 'ar',
    name: 'Arabic',
    nativeName: 'العربية',
    bcp47: 'ar-SA',
    dir: 'rtl',
    googleVoiceFemale: 'ar-XA-Wavenet-A',
    googleVoiceMale: 'ar-XA-Wavenet-B',
    azureVoiceFemale: 'ar-SA-ZariyahNeural',
    azureVoiceMale: 'ar-SA-HamedNeural',
    pollyVoiceFemale: 'Zeina',
    pollyVoiceMale: 'Hala',
  },
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    bcp47: 'es-ES',
    dir: 'ltr',
    googleVoiceFemale: 'es-ES-Neural2-A',
    googleVoiceMale: 'es-ES-Neural2-B',
    azureVoiceFemale: 'es-ES-ElviraNeural',
    azureVoiceMale: 'es-ES-AlvaroNeural',
    pollyVoiceFemale: 'Lucia',
    pollyVoiceMale: 'Sergio',
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    bcp47: 'fr-FR',
    dir: 'ltr',
    googleVoiceFemale: 'fr-FR-Neural2-A',
    googleVoiceMale: 'fr-FR-Neural2-B',
    azureVoiceFemale: 'fr-FR-DeniseNeural',
    azureVoiceMale: 'fr-FR-HenriNeural',
    pollyVoiceFemale: 'Lea',
    pollyVoiceMale: 'Remi',
  },
];

export const DEFAULT_LANGUAGE: LanguageCode = 'te';

export function isSupportedLanguage(code: string): code is LanguageCode {
  return SUPPORTED_LANGUAGES.some((l) => l.code === code);
}

export function getLanguageMeta(code: string): LanguageMeta {
  return (
    SUPPORTED_LANGUAGES.find((l) => l.code === code) ?? SUPPORTED_LANGUAGES[0]
  );
}

export function detectBrowserLanguage(acceptLanguage?: string | null): LanguageCode {
  if (!acceptLanguage) return DEFAULT_LANGUAGE;
  const parts = acceptLanguage
    .split(',')
    .map((p) => p.split(';')[0]?.trim().toLowerCase())
    .filter(Boolean);
  for (const tag of parts) {
    const base = tag.split('-')[0];
    if (isSupportedLanguage(base)) return base;
  }
  return DEFAULT_LANGUAGE;
}
