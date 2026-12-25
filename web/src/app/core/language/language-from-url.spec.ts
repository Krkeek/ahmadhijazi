import { languageFromUrl } from './language-from-url';

describe('languageFromUrl', () => {
  it.each(['/en', '/en/', '/en/imprint', '/en?a=b', '/en#about'])('is English for %s', (url) => {
    expect(languageFromUrl(url)).toBe('en');
  });

  it.each(['/', '/impressum', '/#en', '/energie', '/impressum/en'])('is German for %s', (url) => {
    expect(languageFromUrl(url)).toBe('de');
  });
});
