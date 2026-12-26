import { DOCUMENT, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { CurrentContent } from '@core/content/current-content';
import { DE_CONTENT } from '@core/content/de.content';
import { EN_CONTENT } from '@core/content/en.content';
import { CurrentLanguage } from '@core/language/current-language';
import { CurrentPage } from '@core/language/current-page';
import { Language } from '@core/models/language';
import { PageName } from '@core/models/page-name';
import { SiteContent } from '@core/models/site-content';

import { providePageMetadata } from './provide-page-metadata';

describe('providePageMetadata', () => {
  it('replaces the title and the tags when the page changes', () => {
    const content = signal<SiteContent | undefined>(DE_CONTENT);
    const language = signal<Language>('de');
    const page = signal<PageName | undefined>('home');
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: CurrentContent, useValue: { content } },
        { provide: CurrentLanguage, useValue: { language } },
        { provide: CurrentPage, useValue: { page } },
        providePageMetadata(),
      ],
    });
    const { head } = TestBed.inject(DOCUMENT);
    const canonicals = () => [...head.querySelectorAll('link[rel=canonical]')].map((link) => link.getAttribute('href'));
    TestBed.tick();
    expect(TestBed.inject(DOCUMENT).title).toBe('Ahmad Hijazi – Full Stack Engineer');
    expect(canonicals()).toEqual(['https://www.ahmadhijazi.de/']);
    expect(head.querySelector('script[type="application/ld+json"]')).not.toBeNull();

    content.set(EN_CONTENT);
    language.set('en');
    page.set('legalNotice');
    TestBed.tick();
    expect(TestBed.inject(DOCUMENT).title).toBe('Legal notice – Ahmad Hijazi');
    expect(canonicals()).toEqual(['https://www.ahmadhijazi.de/en/legal-notice']);
    expect(head.querySelector('script[type="application/ld+json"]')).toBeNull();
  });
});
