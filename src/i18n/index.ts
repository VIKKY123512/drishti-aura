import { DEFAULT_LANGUAGE, isSupportedLanguage, type LanguageCode } from './config';

import en from './locales/en.json';
import te from './locales/te.json';
import hi from './locales/hi.json';
import ta from './locales/ta.json';
import kn from './locales/kn.json';
import ml from './locales/ml.json';
import bn from './locales/bn.json';
import mr from './locales/mr.json';
import gu from './locales/gu.json';
import pa from './locales/pa.json';
import ur from './locales/ur.json';
import ar from './locales/ar.json';
import es from './locales/es.json';
import fr from './locales/fr.json';

export type LocaleDictionary = typeof en;

const LOCALES: Record<LanguageCode, LocaleDictionary> = {
  en,
  te,
  hi,
  ta,
  kn,
  ml,
  bn,
  mr,
  gu,
  pa,
  ur,
  ar,
  es,
  fr,
};

export function getDictionary(code: string): LocaleDictionary {
  if (isSupportedLanguage(code)) {
    return LOCALES[code];
  }
  return LOCALES[DEFAULT_LANGUAGE];
}

export function interpolate(
  template: string,
  vars: Record<string, string | number>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    vars[key] !== undefined ? String(vars[key]) : ''
  );
}
