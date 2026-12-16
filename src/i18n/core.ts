import { bundles } from './bundles';
import type { Language, MessageMap } from './types';

export const DEFAULT_LANGUAGE: Language = 'en';
export const STORAGE_KEY = 'ontology-playground.language';

/** Normalize an arbitrary string to a supported Language, or undefined. */
export function normalizeLanguage(raw: string | null | undefined): Language | undefined {
  if (!raw) return undefined;
  const value = raw.trim().toLowerCase();
  if (value === 'en' || value === 'english' || value.startsWith('en-')) return 'en';
  if (value === 'zh' || value === 'zh-cn' || value === 'zh-hans' || value.startsWith('zh-')) return 'zh-CN';
  return undefined;
}

/** Read the `lang` query parameter from a hash string such as `#/designer?lang=zh-CN`. */
export function langFromHash(hash: string): Language | undefined {
  const match = hash.match(/[?&]lang=([^&#]+)/);
  return match ? normalizeLanguage(decodeURIComponent(match[1])) : undefined;
}

/** Read/override the `lang` query parameter in a hash string, preserving all other params. */
export function withLangInHash(hash: string, language: Language | null): string {
  const hashMark = hash.startsWith('#') ? '#' : '';
  const body = hash.replace(/^#/, '');
  const qIndex = body.indexOf('?');
  const path = qIndex === -1 ? body : body.slice(0, qIndex);
  const query = qIndex === -1 ? '' : body.slice(qIndex + 1);
  const params = new URLSearchParams(query);
  if (language === null) {
    params.delete('lang');
  } else {
    params.set('lang', language);
  }
  const nextQuery = params.toString();
  return `${hashMark}${path}${nextQuery ? `?${nextQuery}` : ''}`;
}

/** Detect the initial language from URL override, then storage, then browser, then default. */
export function detectLanguage(options: {
  hash?: string;
  storage?: Pick<Storage, 'getItem'> | null;
  navigatorLanguage?: string;
} = {}): Language {
  const fromUrl = langFromHash(options.hash ?? (typeof window !== 'undefined' ? window.location.hash : ''));
  if (fromUrl) return fromUrl;

  try {
    const storage = options.storage ?? (typeof localStorage !== 'undefined' ? localStorage : null);
    const stored = storage?.getItem(STORAGE_KEY);
    const normalized = normalizeLanguage(stored);
    if (normalized) return normalized;
  } catch {
    // Storage may be unavailable (private mode / SSR) — fall through.
  }

  const nav = options.navigatorLanguage
    ?? (typeof navigator !== 'undefined' ? navigator.language : undefined);
  const fromBrowser = normalizeLanguage(nav);
  return fromBrowser ?? DEFAULT_LANGUAGE;
}

export interface TranslateOptions {
  /** Plural count; selects the `_plural` key when count !== 1. */
  count?: number;
  /** Variables substituted for `{name}` placeholders. */
  vars?: Record<string, string | number>;
  /** Ordered/positional values substituted for `{0}`, `{1}`, … */
  args?: Array<string | number>;
  /** Named placeholders may also be passed directly, e.g. `{ depth, unit }`. */
  [key: string]: string | number | Record<string, string | number> | Array<string | number> | undefined;
}

function interpolate(template: string, options: TranslateOptions): string {
  let result = template;
  // Named placeholders can be supplied directly as options keys (e.g.
  // `{ depth, unit }`) or grouped under `vars`; both are accepted.
  const named: Record<string, string | number> = { ...options.vars };
  for (const [key, value] of Object.entries(options)) {
    if (key === 'vars' || key === 'args' || key === 'count') continue;
    if (typeof value === 'string' || typeof value === 'number') named[key] = value;
  }
  // `count` doubles as the `{count}` placeholder, but an explicit `vars.count`
  // (e.g. a locale-formatted string) takes precedence for display.
  if (options.count !== undefined && named.count === undefined) named.count = options.count;
  for (const [key, value] of Object.entries(named)) {
    result = result.replaceAll(`{${key}}`, String(value));
  }
  if (options.args) {
    options.args.forEach((value, index) => {
      result = result.replaceAll(`{${index}}`, String(value));
    });
  }
  return result;
}

/** Missing-key callback used by the provider to report untranslated strings in development. */
export type MissingKeyHandler = (language: Language, namespace: string, key: string) => void;

/** Look up a message with fallback: requested language → English → key itself. */
export function translate(
  language: Language,
  namespace: string,
  key: string,
  options: TranslateOptions = {},
  onMissing?: MissingKeyHandler,
): string {
  const lookup = (lang: Language): string | undefined => {
    const messages: MessageMap | undefined = bundles[lang]?.[namespace];
    if (!messages) return undefined;
    const pluralKey = `${key}_plural`;
    const usePlural = options.count !== undefined && options.count !== 1;
    return (usePlural ? messages[pluralKey] ?? messages[key] : messages[key]) ?? undefined;
  };

  let template = lookup(language);
  if (template === undefined) {
    onMissing?.(language, namespace, key);
    template = language === DEFAULT_LANGUAGE ? undefined : lookup(DEFAULT_LANGUAGE);
  }
  if (template === undefined) return key;
  return interpolate(template, options);
}
