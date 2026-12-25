import { DOCUMENT, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { provideDocumentLanguage } from '@core/language/provide-document-language';

import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  it.each([
    ['/', 'de'],
    ['/en', 'en'],
  ])('shows the name and the home page at %s and marks the document as "%s"', async (url, language) => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter(routes), provideDocumentLanguage()],
    });
    const fixture = TestBed.createComponent(App);

    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('header h1')?.textContent).toBe('Ahmad Hijazi');
    expect(element.querySelector('main app-home')).not.toBeNull();
    expect(TestBed.inject(DOCUMENT).documentElement.lang).toBe(language);
  });
});
