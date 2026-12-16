import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LANGUAGE,
  STORAGE_KEY,
  detectLanguage,
  langFromHash,
  normalizeLanguage,
  translate,
  withLangInHash,
} from './core';

describe('normalizeLanguage', () => {
  it('maps common variants to supported languages', () => {
    expect(normalizeLanguage('en')).toBe('en');
    expect(normalizeLanguage('en-US')).toBe('en');
    expect(normalizeLanguage('zh')).toBe('zh-CN');
    expect(normalizeLanguage('zh-CN')).toBe('zh-CN');
    expect(normalizeLanguage('zh-Hans')).toBe('zh-CN');
  });

  it('returns undefined for unsupported or empty values', () => {
    expect(normalizeLanguage('fr')).toBeUndefined();
    expect(normalizeLanguage('')).toBeUndefined();
    expect(normalizeLanguage(null)).toBeUndefined();
  });
});

describe('langFromHash / withLangInHash', () => {
  it('reads lang from a hash query', () => {
    expect(langFromHash('#/designer?lang=zh-CN')).toBe('zh-CN');
    expect(langFromHash('#/learn?category=retail&lang=en')).toBe('en');
    expect(langFromHash('#/catalogue')).toBeUndefined();
  });

  it('sets lang while preserving other query params', () => {
    expect(withLangInHash('#/catalogue?category=retail', 'zh-CN'))
      .toBe('#/catalogue?category=retail&lang=zh-CN');
  });

  it('replaces an existing lang value', () => {
    expect(withLangInHash('#/?lang=en', 'zh-CN')).toBe('#/?lang=zh-CN');
  });

  it('removes lang when null', () => {
    expect(withLangInHash('#/catalogue?lang=en&source=x', null))
      .toBe('#/catalogue?source=x');
  });
});

describe('detectLanguage', () => {
  const storage = (value: string | null) => ({ getItem: () => value });

  it('prefers the URL override over storage and browser', () => {
    expect(detectLanguage({
      hash: '#/?lang=zh-CN',
      storage: storage('en'),
      navigatorLanguage: 'en-US',
    })).toBe('zh-CN');
  });

  it('falls back to stored preference', () => {
    expect(detectLanguage({
      hash: '#/',
      storage: storage('zh-CN'),
      navigatorLanguage: 'en-US',
    })).toBe('zh-CN');
  });

  it('falls back to browser language', () => {
    expect(detectLanguage({
      hash: '#/',
      storage: storage(null),
      navigatorLanguage: 'zh-CN',
    })).toBe('zh-CN');
  });

  it('uses the default when nothing matches', () => {
    expect(detectLanguage({
      hash: '#/',
      storage: storage(null),
      navigatorLanguage: 'fr-FR',
    })).toBe(DEFAULT_LANGUAGE);
  });
});

describe('translate', () => {
  it('returns the translated string', () => {
    expect(translate('zh-CN', 'common', 'common.ok')).toBe('确定');
    expect(translate('en', 'common', 'common.ok')).toBe('OK');
  });

  it('interpolates variables and positional args', () => {
    expect(translate('en', 'common', 'common.items', { vars: { count: 3 }, count: 3 }))
      .toBe('3 items');
    expect(translate('zh-CN', 'common', 'common.items', { vars: { count: 3 }, count: 3 }))
      .toBe('3 项');
  });

  it('selects the plural form when count !== 1', () => {
    expect(translate('en', 'common', 'common.items', { count: 1, vars: { count: 1 } }))
      .toBe('1 item');
    expect(translate('en', 'common', 'common.items', { count: 2, vars: { count: 2 } }))
      .toBe('2 items');
  });

  it('falls back to English for a missing key and reports it', async () => {
    const { bundles } = await import('./bundles');
    const zhCommon = bundles['zh-CN'].common as Record<string, string>;
    const saved = zhCommon['common.loading'];
    delete zhCommon['common.loading'];
    try {
      const missing: string[] = [];
      expect(translate('zh-CN', 'common', 'common.loading', {}, (lang, ns, key) => {
        missing.push(`${lang}:${ns}:${key}`);
      })).toBe('Loading…');
      expect(missing).toEqual(['zh-CN:common:common.loading']);
    } finally {
      zhCommon['common.loading'] = saved;
    }
  });

  it('returns the key itself when no translation exists in any language', () => {
    expect(translate('zh-CN', 'common', 'does.not.exist')).toBe('does.not.exist');
  });
});

describe('storage key', () => {
  it('is stable', () => {
    expect(STORAGE_KEY).toBe('ontology-playground.language');
  });
});
