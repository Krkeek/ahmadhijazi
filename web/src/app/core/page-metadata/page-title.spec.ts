import { DE_CONTENT } from '@core/content/de.content';

import { pageTitle } from './page-title';

describe('pageTitle', () => {
  it.each([
    ['home', 'Ahmad Hijazi – Full Stack Engineer'],
    ['legalNotice', 'Impressum – Ahmad Hijazi'],
    ['privacy', 'Datenschutz – Ahmad Hijazi'],
    [undefined, 'Seite nicht gefunden – Ahmad Hijazi'],
  ] as const)('names the page "%s" "%s"', (page, title) => {
    expect(pageTitle(DE_CONTENT, page)).toBe(title);
  });
});
