import { DOCUMENT, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';

import { ContentRepository } from '@core/content/content-repository';
import { FileContentRepository } from '@core/content/file-content-repository';
import { provideDocumentLanguage } from '@core/language/provide-document-language';

import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  it.each([
    ['/', 'de', 'Über mich'],
    ['/en', 'en', 'About me'],
  ])(
    'shows the left column and the home page at %s and marks the document as "%s"',
    async (url, language, firstSection) => {
      TestBed.configureTestingModule({
        providers: [
          provideZonelessChangeDetection(),
          provideRouter(routes, withComponentInputBinding()),
          provideDocumentLanguage(),
          { provide: ContentRepository, useClass: FileContentRepository },
        ],
      });
      const fixture = TestBed.createComponent(App);

      await TestBed.inject(Router).navigateByUrl(url);
      await fixture.whenStable();

      const element = fixture.nativeElement as HTMLElement;
      expect(element.querySelector('header h1')?.textContent).toBe('Ahmad Hijazi');
      expect(element.querySelector('header nav a')?.textContent).toBe(firstSection);
      expect(element.querySelector('main app-home')).not.toBeNull();
      expect(TestBed.inject(DOCUMENT).documentElement.lang).toBe(language);
    },
  );

  it.each([
    ['/impressum', 'Impressum', '/en/legal-notice'],
    ['/en/legal-notice', 'Legal notice', '/impressum'],
    ['/datenschutz', 'Datenschutz', '/en/privacy'],
    ['/en/privacy', 'Privacy', '/datenschutz'],
  ])('shows the legal page at %s and links to it in the other language', async (url, title, otherUrl) => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes, withComponentInputBinding()),
        { provide: ContentRepository, useClass: FileContentRepository },
      ],
    });
    const fixture = TestBed.createComponent(App);

    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('main h2')?.textContent).toBe(title);
    expect(element.querySelector('footer [aria-current="page"]')?.textContent).toBe(title);
    expect(element.querySelector('app-language-switch a')?.getAttribute('href')).toBe(otherUrl);
  });

  it('keeps the focus on the language link after it was used', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes, withComponentInputBinding()),
        { provide: ContentRepository, useClass: FileContentRepository },
      ],
    });
    const fixture = TestBed.createComponent(App);
    const element = fixture.nativeElement as HTMLElement;
    document.body.append(element);
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();

    const link = element.querySelector<HTMLAnchorElement>('app-language-switch a');
    link?.focus();
    link?.click();
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/en');
    expect(link?.getAttribute('aria-label')).toBe('Deutsch');
    expect(document.activeElement).toBe(link);
  });

  it('glitches when the language changes, but not when the page opens', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes, withComponentInputBinding()),
        { provide: ContentRepository, useClass: FileContentRepository },
      ],
    });
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    const fixture = TestBed.createComponent(App);
    const element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
    expect(element.classList).not.toContain('glitching');

    await router.navigateByUrl('/en');
    await fixture.whenStable();
    expect(element.classList).toContain('glitching');

    element.querySelector('main')?.dispatchEvent(new Event('animationend', { bubbles: true }));
    await fixture.whenStable();
    expect(element.classList).not.toContain('glitching');
  });
});
