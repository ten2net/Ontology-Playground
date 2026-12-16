/** Supported UI languages. */
export type Language = 'en' | 'zh-CN';

/** A flat dictionary of translation keys to strings. */
export type MessageMap = Record<string, string>;

/** Shape of a locale namespace bundle, keyed by namespace name. */
export type LocaleBundle = Record<string, MessageMap>;
