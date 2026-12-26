import { ApplicationRef, provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { CurrentLanguage } from '@core/language/current-language';
import { Language } from '@core/models/language';
import { SiteContent } from '@core/models/site-content';

import { ContentRepository } from './content-repository';
import { CurrentContent } from './current-content';
import { DE_CONTENT } from './de.content';
import { EN_CONTENT } from './en.content';

describe('CurrentContent', () => {
  it('follows the language and keeps the old texts while the new ones load', async () => {
    const language = signal<Language>('de');
    let finishLoading: (content: SiteContent) => void = () => undefined;
    const getContent = () => new Promise<SiteContent>((resolve) => (finishLoading = resolve));
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: CurrentLanguage, useValue: { language } },
        { provide: ContentRepository, useValue: { getContent } },
      ],
    });
    const { content } = TestBed.inject(CurrentContent);
    const app = TestBed.inject(ApplicationRef);

    TestBed.tick();
    expect(content()).toBeUndefined();
    finishLoading(DE_CONTENT);
    await app.whenStable();
    expect(content()).toBe(DE_CONTENT);

    language.set('en');
    TestBed.tick();
    expect(content()).toBe(DE_CONTENT);
    finishLoading(EN_CONTENT);
    await app.whenStable();
    expect(content()).toBe(EN_CONTENT);
  });
});
