import type { Language, LocaleBundle } from './types';
import { common as enCommon } from './locales/en/common';
import { common as zhCommon } from './locales/zh-CN/common';
import { help as enHelp } from './locales/en/help';
import { help as zhHelp } from './locales/zh-CN/help';
import { panels as enPanels } from './locales/en/panels';
import { panels as zhPanels } from './locales/zh-CN/panels';
import { graph as enGraph } from './locales/en/graph';
import { graph as zhGraph } from './locales/zh-CN/graph';
import { designer as enDesigner } from './locales/en/designer';
import { designer as zhDesigner } from './locales/zh-CN/designer';

/** All registered locale bundles, keyed by language. */
export const bundles: Record<Language, LocaleBundle> = {
  en: { common: enCommon, help: enHelp, panels: enPanels, graph: enGraph, designer: enDesigner },
  'zh-CN': { common: zhCommon, help: zhHelp, panels: zhPanels, graph: zhGraph, designer: zhDesigner },
};
