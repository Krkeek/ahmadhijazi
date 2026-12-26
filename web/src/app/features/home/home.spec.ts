import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { CurrentContent } from '@core/content/current-content';
import { DE_CONTENT } from '@core/content/de.content';
import { EN_CONTENT } from '@core/content/en.content';

import { Home } from './home';

describe('Home', () => {
  it.each([
    ['German', DE_CONTENT],
    ['English', EN_CONTENT],
  ])('shows the sections in order in %s', async (_, content) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: CurrentContent, useValue: { content: signal(content) } },
      ],
    });
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    const titles = [...(fixture.nativeElement as HTMLElement).querySelectorAll('h2')].map((title) => title.textContent);
    expect(titles).toEqual([
      content.about.title,
      content.experience.title,
      content.education.title,
      content.projects.title,
    ]);
  });
});
