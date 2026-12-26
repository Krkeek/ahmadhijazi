import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { DE_CONTENT } from '@core/content/de.content';
import { EN_CONTENT } from '@core/content/en.content';
import { CurrentLanguage } from '@core/language/current-language';

import { SectionNav } from './section-nav';

describe('SectionNav', () => {
  it.each([
    ['de', DE_CONTENT, '/'],
    ['en', EN_CONTENT, '/en'],
  ] as const)('links to the four sections of the home page in "%s"', async (language, content, home) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        { provide: CurrentLanguage, useValue: { language: signal(language) } },
      ],
    });
    const fixture = TestBed.createComponent(SectionNav);
    fixture.componentRef.setInput('content', content);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const links = [...element.querySelectorAll('a')].map((link) => [link.textContent, link.getAttribute('href')]);
    expect(links).toEqual([
      [content.about.title, `${home}#about`],
      [content.experience.title, `${home}#experience`],
      [content.education.title, `${home}#education`],
      [content.projects.title, `${home}#projects`],
    ]);
    expect(element.querySelector('nav')?.getAttribute('aria-label')).toBe(content.navigation.label);
  });
});
