import assert from 'node:assert/strict';
import test from 'node:test';
import { createI18n, resources } from '../src/locales/i18n.js';
import { readStoredLocale, storeLocale } from '../src/locales/preference.js';

test('missing or empty Portuguese copy falls back to English', () => {
  const i18n = createI18n('pt-BR', {
    ...resources,
    'pt-BR': { ui: { navigation: { contact: '' } }, editorial: {} },
  });

  assert.equal(i18n.t('navigation.contact'), 'Contact');
  assert.equal(i18n.t('editorial:studio.aboutTitle'), 'Games are our medium.');
});

test('locale preference defaults to English and only saves supported choices', () => {
  const values = new Map();
  const storage = { getItem: values.get.bind(values), setItem: values.set.bind(values) };
  assert.equal(readStoredLocale(storage), 'en-US');
  storeLocale('pt-BR', storage);
  assert.equal(readStoredLocale(storage), 'pt-BR');
  storeLocale('pt-PT', storage);
  assert.equal(readStoredLocale(storage), 'pt-BR');
  assert.equal(readStoredLocale({ getItem: () => 'fr-FR' }), 'en-US');
});

function catalogKeys(catalog, prefix = '') {
  return Object.entries(catalog).flatMap(([key, value]) => {
    const path = `${prefix}${key}`;
    if (typeof value === 'string') {
      assert.ok(value.trim(), `${path} is empty`);
      return path;
    }
    return catalogKeys(value, `${path}.`);
  }).sort();
}

test('bundled locale files have matching keys and the bite labels support both plural forms', () => {
  assert.deepEqual(catalogKeys(resources['en-US']), catalogKeys(resources['pt-BR']));
  for (const [locale, singular, plural] of [
    ['en-US', 'Panetone logo 2, 1 bite left', 'Panetone logo 2, 3 bites left'],
    ['pt-BR', 'Logotipo da Panetone 2, resta 1 mordida', 'Logotipo da Panetone 2, restam 3 mordidas'],
  ]) {
    const i18n = createI18n(locale);
    assert.equal(i18n.t('game.piece', { number: 2, count: 1 }), singular);
    assert.equal(i18n.t('game.piece', { number: 2, count: 3 }), plural);
  }
});

test('locale preference tolerates denied browser storage', () => {
  const denied = () => { throw new Error('Storage denied'); };
  const storage = { getItem: denied, setItem: denied };
  assert.equal(readStoredLocale(storage), 'en-US');
  assert.doesNotThrow(() => storeLocale('pt-BR', storage));
});
