import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CurrentLanguage } from '@core/language/current-language';

import { LanguageSwitch } from './language-switch';

describe('LanguageSwitch', () => {
  it.each([
    ['de', 'en', '/en'],
    ['en', 'de', '/'],
  ] as const)('leads from "%s" to "%s"', async (language, otherLanguage, path) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        { provide: CurrentLanguage, useValue: { language: signal(language) } },
      ],
    });
    const fixture = TestBed.createComponent(LanguageSwitch);
    fixture.componentRef.setInput('label', 'Other language');
    await fixture.whenStable();

    const link = (fixture.nativeElement as HTMLElement).querySelector('a');
    expect(link?.textContent.trim()).toBe('Other language');
    expect(link?.getAttribute('href')).toBe(path);
    expect(link?.lang).toBe(otherLanguage);
    expect(link?.hreflang).toBe(otherLanguage);
  });
});
