import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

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

  it('marks the section in the address as current, the first one without it, and none on other pages', async () => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([{ path: '**', children: [] }])],
    });
    const fixture = TestBed.createComponent(SectionNav);
    fixture.componentRef.setInput('content', DE_CONTENT);
    const currentLinks = () =>
      [...(fixture.nativeElement as HTMLElement).querySelectorAll('[aria-current="true"]')].map(
        (link) => link.textContent,
      );

    for (const [url, titles] of [
      ['/', [DE_CONTENT.about.title]],
      ['/#education', [DE_CONTENT.education.title]],
      ['/#unknown', [DE_CONTENT.about.title]],
      ['/impressum', []],
      ['/unknown', []],
    ] as const) {
      await TestBed.inject(Router).navigateByUrl(url);
      await fixture.whenStable();
      expect(currentLinks()).toEqual(titles);
    }
  });

  it('follows the scrolling', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideRouter([])] });
    const tops = { about: 0, experience: 500, education: 1500 };
    const sections = Object.entries(tops).map(([id, top]) => {
      const section = document.createElement('section');
      section.id = id;
      section.getBoundingClientRect = () => new DOMRect(0, top - window.scrollY);
      document.body.append(section);
      return section;
    });
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(3000);
    const fixture = TestBed.createComponent(SectionNav);
    fixture.componentRef.setInput('content', DE_CONTENT);
    const currentLink = () => (fixture.nativeElement as HTMLElement).querySelector('[aria-current]')?.textContent;
    const scrollTo = async (scrollY: number) => {
      vi.stubGlobal('scrollY', scrollY);
      window.dispatchEvent(new Event('scroll'));
      await fixture.whenStable();
    };

    await scrollTo(0);
    expect(currentLink()).toBe(DE_CONTENT.about.title);
    await scrollTo(600);
    expect(currentLink()).toBe(DE_CONTENT.experience.title);
    await scrollTo(1600);
    expect(currentLink()).toBe(DE_CONTENT.education.title);

    sections.forEach((section) => section.remove());
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
});
