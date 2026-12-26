import { Language } from '@core/models/language';
import { PageName } from '@core/models/page-name';

export const PAGE_PATHS: Readonly<Record<PageName, Readonly<Record<Language, string>>>> = {
  home: { de: '/', en: '/en' },
  legalNotice: { de: '/impressum', en: '/en/legal-notice' },
  privacy: { de: '/datenschutz', en: '/en/privacy' },
};
