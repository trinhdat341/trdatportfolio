import { useEffect, useState } from 'react';

export type Language = 'vi' | 'en';

const LANG_STORAGE_KEY = 'ttd_preferred_lang';

function getInitialStoredLang(): Language {
  if (typeof window === 'undefined') {
    return 'vi';
  }
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === 'en' || stored === 'vi') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted iframes
  }
  return 'vi';
}

export function useRegionLanguage() {
  const [lang, setLangState] = useState<Language>(getInitialStoredLang);

  const setLanguage = (nextLang: Language) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Trinh Tien Dat — Brand Identity & Packaging Design'
        : 'Trịnh Tiến Đạt — Thiết Kế Nhận Diện Thương Hiệu';
  }, [lang]);

  return {
    lang,
    setLanguage,
    showLanguageToggle: true,
  };
}
