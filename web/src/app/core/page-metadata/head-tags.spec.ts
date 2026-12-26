import { DE_CONTENT } from '@core/content/de.content';
import { EN_CONTENT } from '@core/content/en.content';

import { headTags } from './head-tags';

describe('headTags', () => {
  it('links a page to itself and to both languages', () => {
    const links = headTags(EN_CONTENT, 'en', 'privacy').filter(({ name }) => name === 'link');

    expect(links.map(({ attributes }) => attributes)).toEqual([
      { rel: 'canonical', href: 'https://www.ahmadhijazi.de/en/privacy' },
      { rel: 'alternate', hreflang: 'de', href: 'https://www.ahmadhijazi.de/datenschutz' },
      { rel: 'alternate', hreflang: 'en', href: 'https://www.ahmadhijazi.de/en/privacy' },
      { rel: 'alternate', hreflang: 'x-default', href: 'https://www.ahmadhijazi.de/datenschutz' },
    ]);
  });

  it('describes the page in its language', () => {
    const attributes = headTags(DE_CONTENT, 'de', 'home').map((tag) => tag.attributes);

    expect(attributes).toContainEqual({ name: 'description', content: DE_CONTENT.descriptions.home });
    expect(attributes).toContainEqual({ property: 'og:locale', content: 'de_DE' });
    expect(attributes).toContainEqual({ property: 'og:image', content: 'https://www.ahmadhijazi.de/preview.png' });
  });

  it('describes the person only on the home page, without a way to end the script early', () => {
    const profile = { ...DE_CONTENT.profile, role: '</script>' };
    const script = headTags({ ...DE_CONTENT, profile }, 'de', 'home').find(({ name }) => name === 'script');

    expect(script?.text).not.toContain('<');
    expect(JSON.parse(script?.text ?? '')).toMatchObject({ jobTitle: '</script>' });
    expect(headTags(DE_CONTENT, 'de', 'privacy').some(({ name }) => name === 'script')).toBe(false);
  });

  it('keeps unknown addresses out of search engines', () => {
    expect(headTags(DE_CONTENT, 'de', undefined)).toEqual([
      { name: 'meta', attributes: { name: 'robots', content: 'noindex' } },
    ]);
  });
});
