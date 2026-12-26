import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CurrentLanguage } from '@core/language/current-language';
import { CurrentPage } from '@core/language/current-page';

import { LanguageSwitch } from './language-switch';

describe('LanguageSwitch', () => {
  it.each([
    ['home', 'de', 'en', '/en'],
    ['home', 'en', 'de', '/'],
    ['privacy', 'de', 'en', '/en/privacy'],
    ['legalNotice', 'en', 'de', '/impressum'],
    [undefined, 'de', 'en', '/en'],
  ] as const)('leads from the page "%s" in "%s" to "%s"', async (page, language, otherLanguage, path) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        { provide: CurrentLanguage, useValue: { language: signal(language) } },
        { provide: CurrentPage, useValue: { page: signal(page) } },
      ],
    });
    const fixture = TestBed.createComponent(LanguageSwitch);
    fixture.componentRef.setInput('label', 'Other language');
    await fixture.whenStable();

    const link = (fixture.nativeElement as HTMLElement).querySelector('a');
    expect(link?.textContent.trim()).toBe(otherLanguage);
    const name = `${otherLanguage.toUpperCase()} – Other language`;
    expect(link?.getAttribute('aria-label')).toBe(name);
    expect(link?.title).toBe(name);
    expect(link?.getAttribute('href')).toBe(path);
    expect(link?.lang).toBe(otherLanguage);
    expect(link?.hreflang).toBe(otherLanguage);
  });
});
