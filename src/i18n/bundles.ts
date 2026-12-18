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

import { tour as enTour } from './locales/en/tour';
import { tour as zhTour } from './locales/zh-CN/tour';
import { nl as enNl } from './locales/en/nl';
import { nl as zhNl } from './locales/zh-CN/nl';
import { embed as enEmbed } from './locales/en/embed';
import { embed as zhEmbed } from './locales/zh-CN/embed';
import { a11y as enA11y } from './locales/en/a11y';
import { a11y as zhA11y } from './locales/zh-CN/a11y';
import { catalogue as enCatalogue } from './locales/en/catalogue';
import { catalogue as zhCatalogue } from './locales/zh-CN/catalogue';
import { quest as enQuest } from './locales/en/quest';
import { quest as zhQuest } from './locales/zh-CN/quest';

/** All registered locale bundles, keyed by language. */
export const bundles: Record<Language, LocaleBundle> = {
  en: { common: enCommon, help: enHelp, panels: enPanels, graph: enGraph, designer: enDesigner, io: enIo, header: enHeader, gallery: enGallery, learn: enLearn, command: enCommand, tour: enTour, nl: enNl, embed: enEmbed, a11y: enA11y, catalogue: enCatalogue, quest: enQuest },
  'zh-CN': { common: zhCommon, help: zhHelp, panels: zhPanels, graph: zhGraph, designer: zhDesigner, io: zhIo, header: zhHeader, gallery: zhGallery, learn: zhLearn, command: zhCommand, tour: zhTour, nl: zhNl, embed: zhEmbed, a11y: zhA11y, catalogue: zhCatalogue, quest: zhQuest },
};
