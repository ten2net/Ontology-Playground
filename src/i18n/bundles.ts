import type { Language, LocaleBundle } from './types';
import { common as enCommon } from './locales/en/common';
import { common as zhCommon } from './locales/zh-CN/common';
import { help as enHelp } from './locales/en/help';
import { help as zhHelp } from './locales/zh-CN/help';
import { panels as enPanels } from './locales/en/panels';
import { panels as zhPanels } from './locales/zh-CN/panels';

/** All registered locale bundles, keyed by language. */
export const bundles: Record<Language, LocaleBundle> = {
  en: { common: enCommon, help: enHelp, panels: enPanels },
  'zh-CN': { common: zhCommon, help: zhHelp, panels: zhPanels },
};
