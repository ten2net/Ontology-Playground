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
import { io as enIo } from './locales/en/io';
import { io as zhIo } from './locales/zh-CN/io';
import { header as enHeader } from './locales/en/header';
import { header as zhHeader } from './locales/zh-CN/header';
import { gallery as enGallery } from './locales/en/gallery';
import { gallery as zhGallery } from './locales/zh-CN/gallery';
import { learn as enLearn } from './locales/en/learn';
import { learn as zhLearn } from './locales/zh-CN/learn';
import { command as enCommand } from './locales/en/command';
import { command as zhCommand } from './locales/zh-CN/command';

/** All registered locale bundles, keyed by language. */
export const bundles: Record<Language, LocaleBundle> = {
  en: { common: enCommon, help: enHelp, panels: enPanels, graph: enGraph, designer: enDesigner, io: enIo, header: enHeader, gallery: enGallery, learn: enLearn, command: enCommand },
  'zh-CN': { common: zhCommon, help: zhHelp, panels: zhPanels, graph: zhGraph, designer: zhDesigner, io: zhIo, header: zhHeader, gallery: zhGallery, learn: zhLearn, command: zhCommand },
};
