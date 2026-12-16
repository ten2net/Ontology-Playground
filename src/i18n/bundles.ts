import type { Language, LocaleBundle } from './types';
import { common as enCommon } from './locales/en/common';
import { common as zhCommon } from './locales/zh-CN/common';

/** All registered locale bundles, keyed by language. */
export const bundles: Record<Language, LocaleBundle> = {
  en: { common: enCommon },
  'zh-CN': { common: zhCommon },
};
