import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideClientHydration, withNoIncrementalHydration } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { ContentRepository } from '@core/content/content-repository';
import { FileContentRepository } from '@core/content/file-content-repository';
import { provideDocumentLanguage } from '@core/language/provide-document-language';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(),
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
    provideDocumentLanguage(),
    // Incremental hydration adds an inline script, which a strict Content-Security-Policy blocks.
    provideClientHydration(withNoIncrementalHydration()),
    { provide: ContentRepository, useClass: FileContentRepository },
  ],
};
