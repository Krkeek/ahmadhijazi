import { pageFromUrl } from './page-from-url';

describe('pageFromUrl', () => {
  it.each([
    ['/', 'home'],
    ['/en', 'home'],
    ['/en#about', 'home'],
    ['/impressum', 'legalNotice'],
    ['/en/legal-notice', 'legalNotice'],
    ['/datenschutz', 'privacy'],
    ['/en/privacy/', 'privacy'],
    ['/en/privacy?a=b', 'privacy'],
    ['/unknown', undefined],
    ['/en/unknown', undefined],
  ])('finds the page for %s', (url, page) => {
    expect(pageFromUrl(url)).toBe(page);
  });
});
