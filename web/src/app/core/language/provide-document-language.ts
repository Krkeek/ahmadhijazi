import { DOCUMENT, EnvironmentProviders, effect, inject, provideEnvironmentInitializer } from '@angular/core';

import { CurrentLanguage } from './current-language';

/** Keeps `<html lang>` in step with the address, in the browser and in the HTML the build saves. */
export function provideDocumentLanguage(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    const { documentElement } = inject(DOCUMENT);
    const { language } = inject(CurrentLanguage);
    effect(() => {
      documentElement.lang = language();
    });
  });
}
