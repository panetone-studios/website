import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';
import enEditorial from './en-US/editorial.json' with { type: 'json' };
import enUi from './en-US/ui.json' with { type: 'json' };
import ptEditorial from './pt-BR/editorial.json' with { type: 'json' };
import ptUi from './pt-BR/ui.json' with { type: 'json' };
import { defaultLocale, locales } from './preference.js';

export const resources = {
  'en-US': { ui: enUi, editorial: enEditorial },
  'pt-BR': { ui: ptUi, editorial: ptEditorial },
};

export function createI18n(locale = defaultLocale, catalogs = resources) {
  const instance = createInstance();
  instance.use(initReactI18next).init({
    lng: locale,
    supportedLngs: locales.map(({ id }) => id),
    fallbackLng: defaultLocale,
    load: 'currentOnly',
    resources: catalogs,
    ns: ['ui', 'editorial'],
    defaultNS: 'ui',
    returnEmptyString: false,
    interpolation: { escapeValue: false }, // React escapes text and attributes.
    initAsync: false, // All catalogs are bundled; render with the locale ready.
  });
  return instance;
}
