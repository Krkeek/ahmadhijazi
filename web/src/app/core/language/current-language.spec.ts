import { ChangeDetectionStrategy, Component, inject, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { CurrentLanguage } from './current-language';

@Component({ template: '', changeDetection: ChangeDetectionStrategy.OnPush })
class Page {
  readonly languageAtCreation = inject(CurrentLanguage).language();
}

describe('CurrentLanguage', () => {
  it('follows the address, already while a page is being created', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([
          { path: '', component: Page },
          { path: 'en', component: Page },
        ]),
      ],
    });
    const currentLanguage = TestBed.inject(CurrentLanguage);
    const harness = await RouterTestingHarness.create();

    for (const [url, language] of [
      ['/', 'de'],
      ['/en', 'en'],
      ['/', 'de'],
    ] as const) {
      const page = await harness.navigateByUrl(url, Page);
      expect(page.languageAtCreation).toBe(language);
      expect(currentLanguage.language()).toBe(language);
    }
  });
});
