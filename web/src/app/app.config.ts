import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideClientHydration, withNoIncrementalHydration } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';

import { ContentRepository } from '@core/content/content-repository';
import { FileContentRepository } from '@core/content/file-content-repository';
import { KeepPageOnLanguageChange } from '@core/language/keep-page-on-language-change';
import { provideDocumentLanguage } from '@core/language/provide-document-language';
import { providePageMetadata } from '@core/page-metadata/provide-page-metadata';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    { provide: RouteReuseStrategy, useClass: KeepPageOnLanguageChange },
    provideDocumentLanguage(),
    providePageMetadata(),
    provideClientHydration(withNoIncrementalHydration()),
    { provide: ContentRepository, useClass: FileContentRepository },
  ],
};
