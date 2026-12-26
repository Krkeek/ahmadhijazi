import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CurrentContent } from '@core/content/current-content';
import { EN_CONTENT } from '@core/content/en.content';
import { CurrentLanguage } from '@core/language/current-language';

import { LegalPage } from './legal-page';

describe('LegalPage', () => {
  it.each(['legalNotice', 'privacy'] as const)('shows every section of "%s" and a way home', async (page) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        { provide: CurrentLanguage, useValue: { language: signal('en') } },
        { provide: CurrentContent, useValue: { content: signal(EN_CONTENT) } },
      ],
    });
    const fixture = TestBed.createComponent(LegalPage);
    fixture.componentRef.setInput('page', page);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const text = EN_CONTENT[page];
    const all = (selector: string) => [...element.querySelectorAll(selector)];
    expect(element.querySelector('h2')?.textContent).toBe(text.title);
    expect(all('h3').map((heading) => heading.textContent)).toEqual(text.sections.map((section) => section.title));
    expect(all('p').map((paragraph) => paragraph.textContent)).toEqual(
      text.sections.flatMap((section) => section.paragraphs),
    );
    expect(all('section a').map((link) => link.getAttribute('href'))).toEqual(
      text.sections.flatMap((section) => section.links.map((link) => link.url)),
    );
    expect(element.querySelector('a')?.getAttribute('href')).toBe('/en');
  });
});
