import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ContentRepository } from '@core/content/content-repository';
import { DE_CONTENT } from '@core/content/de.content';
import { EN_CONTENT } from '@core/content/en.content';
import { FileContentRepository } from '@core/content/file-content-repository';

import { NotFound } from './not-found';

describe('NotFound', () => {
  it('shows the text and a way home in both languages', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        { provide: ContentRepository, useClass: FileContentRepository },
      ],
    });
    const fixture = TestBed.createComponent(NotFound);
    await fixture.whenStable();

    const sections = [...(fixture.nativeElement as HTMLElement).querySelectorAll('section')].map((section) => ({
      lang: section.lang,
      title: section.querySelector('h2')?.textContent,
      text: section.querySelector('p')?.textContent,
      home: section.querySelector('a')?.textContent,
      path: section.querySelector('a')?.getAttribute('href'),
    }));
    expect(sections).toEqual([
      { lang: 'de', ...DE_CONTENT.notFound, home: DE_CONTENT.navigation.home, path: '/' },
      { lang: 'en', ...EN_CONTENT.notFound, home: EN_CONTENT.navigation.home, path: '/en' },
    ]);
  });
});
