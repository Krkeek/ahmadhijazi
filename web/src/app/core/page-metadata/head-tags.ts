import { PAGE_PATHS } from '@core/language/page-paths';
import { Language } from '@core/models/language';
import { PageName } from '@core/models/page-name';
import { SiteContent } from '@core/models/site-content';

import { pageTitle } from './page-title';
import { personData } from './person-data';
import { SITE_ORIGIN } from './site-origin';

export interface HeadTag {
  readonly name: 'link' | 'meta' | 'script';
  readonly attributes: Readonly<Record<string, string>>;
  readonly text?: string;
}

const LOCALES: Readonly<Record<Language, string>> = { de: 'de_DE', en: 'en_US' };

/** What search engines and link previews read about a page. An unknown address has no page. */
export function headTags(content: SiteContent, language: Language, page: PageName | undefined): readonly HeadTag[] {
  if (!page) return [meta('name', 'robots', 'noindex')];

  const { name, role } = content.profile;
  const description = content.descriptions[page];
  const paths = PAGE_PATHS[page];
  const address = SITE_ORIGIN + paths[language];
  return [
    meta('name', 'description', description),
    { name: 'link', attributes: { rel: 'canonical', href: address } },
    alternate('de', paths.de),
    alternate('en', paths.en),
    alternate('x-default', paths.de),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', name),
    meta('property', 'og:title', pageTitle(content, page)),
    meta('property', 'og:description', description),
    meta('property', 'og:url', address),
    meta('property', 'og:locale', LOCALES[language]),
    meta('property', 'og:image', `${SITE_ORIGIN}/preview.png`),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', `${name}, ${role}`),
    meta('name', 'twitter:card', 'summary_large_image'),
    ...(page === 'home' ? [structuredData(personData(content))] : []),
  ];
}

function meta(key: 'name' | 'property', value: string, content: string): HeadTag {
  return { name: 'meta', attributes: { [key]: value, content } };
}

function alternate(hreflang: string, path: string): HeadTag {
  return { name: 'link', attributes: { rel: 'alternate', hreflang, href: SITE_ORIGIN + path } };
}

function structuredData(data: object): HeadTag {
  // Escaped, so that a text containing "</script>" cannot end the element early.
  const text = JSON.stringify(data).replaceAll('<', '\\u003c');
  return { name: 'script', attributes: { type: 'application/ld+json' }, text };
}
