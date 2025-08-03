import esTranslations from './es.json';
import enTranslations from './en.json';

export type Locale = 'es' | 'en';

const translations = {
  es: esTranslations,
  en: enTranslations,
};

export function getTranslations(locale: Locale) {
  return translations[locale] || translations.es;
}

export function t(locale: Locale, key: string): string {
  const keys = key.split('.');
  let value: any = getTranslations(locale);
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}

export function getCurrentLocale(): Locale {
  // Server-side: always return default locale
  if (typeof window === 'undefined') {
    return 'es';
  }
  
  // Client-side logic
  const stored = localStorage.getItem('locale');
  console.log('Stored locale in localStorage:', stored);
  if (stored && (stored === 'es' || stored === 'en')) {
    console.log('Using stored locale:', stored);
    return stored as Locale;
  }
  
  // Detect from URL
  const path = window.location.pathname;
  console.log('Current path for locale detection:', path);
  if (path.startsWith('/en')) {
    console.log('Detected EN from URL');
    return 'en';
  }
  
  console.log('Using default locale: es');
  return 'es'; // Default locale
}

export function setLocale(locale: Locale) {
  console.log('setLocale called with:', locale);
  if (typeof window !== 'undefined') {
    // Save locale to localStorage
    localStorage.setItem('locale', locale);
    console.log('Locale saved to localStorage:', locale);
    
    // Always redirect to ensure proper locale handling
    const currentPath = window.location.pathname;
    console.log('Current path:', currentPath);
    
    let newPath = currentPath;
    
    // Remove any existing locale prefix
    if (currentPath.startsWith('/en')) {
      newPath = currentPath.replace('/en', '') || '/';
    }
    
    // Add new locale prefix if not default
    if (locale === 'en') {
      newPath = '/en' + newPath;
    }
    
    console.log('Redirecting to:', newPath);
    // Force reload to ensure proper locale handling
    window.location.href = newPath;
  }
}

export function getLocalizedPath(path: string, locale?: Locale): string {
  const currentLocale = locale || getCurrentLocale();
  if (currentLocale === 'en') {
    return `/en${path === '/' ? '' : path}`;
  }
  return path;
}

export function removeLocaleFromPath(path: string): string {
  return path.replace(/^\/en/, '') || '/';
}