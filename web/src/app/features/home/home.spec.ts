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
  ])('starts with the introduction in %s', async (_, content) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: CurrentContent, useValue: { content: signal(content) } },
      ],
    });
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    const firstSection = (fixture.nativeElement as HTMLElement).querySelector('section');
    expect(firstSection?.querySelector('h2')?.textContent).toBe(content.about.title);
    expect(firstSection?.querySelectorAll('p')).toHaveLength(content.about.paragraphs.length);
  });
});
