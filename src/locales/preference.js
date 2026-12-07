export const locales = [
  { id: 'en-US', short: 'EN', name: 'English' },
  { id: 'pt-BR', short: 'PT-BR', name: 'Português (Brasil)' },
];

export const defaultLocale = locales[0].id;
const storageKey = 'panetone-locale';

export function isSupportedLocale(value) {
  return locales.some(({ id }) => id === value);
}

export function readStoredLocale(storage) {
  try {
    const value = (storage ?? globalThis.localStorage)?.getItem(storageKey);
    if (isSupportedLocale(value)) return value;
  } catch {
    // The browser can deny access to storage itself, not just to its methods.
  }
  return defaultLocale;
}

export function storeLocale(locale, storage) {
  if (!isSupportedLocale(locale)) return;
  try {
    (storage ?? globalThis.localStorage)?.setItem(storageKey, locale);
  } catch {
    // The current selection still works without persistence.
  }
}
