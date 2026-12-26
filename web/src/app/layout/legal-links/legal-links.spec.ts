import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { DE_CONTENT } from '@core/content/de.content';
import { EN_CONTENT } from '@core/content/en.content';
import { CurrentLanguage } from '@core/language/current-language';

import { LegalLinks } from './legal-links';

describe('LegalLinks', () => {
  it.each([
    ['de', DE_CONTENT, ['/impressum', '/datenschutz']],
    ['en', EN_CONTENT, ['/en/legal-notice', '/en/privacy']],
  ] as const)('links to both legal pages in "%s"', async (language, content, paths) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        { provide: CurrentLanguage, useValue: { language: signal(language) } },
      ],
    });
    const fixture = TestBed.createComponent(LegalLinks);
    fixture.componentRef.setInput('content', content);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const links = [...element.querySelectorAll('a')].map((link) => [link.textContent, link.getAttribute('href')]);
    expect(links).toEqual([
      [content.legalNotice.title, paths[0]],
      [content.privacy.title, paths[1]],
    ]);
    expect(element.querySelector('nav')?.getAttribute('aria-label')).toBe(content.navigation.legal);
  });
});
