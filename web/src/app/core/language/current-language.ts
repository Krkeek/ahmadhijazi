import { Injectable, computed, inject } from '@angular/core';
import { Router } from '@angular/router';

import { Language } from '@core/models/language';

import { languageFromUrl } from './language-from-url';

/** The language the address means. Components read it from here instead of looking at the address themselves. */
@Injectable({ providedIn: 'root' })
export class CurrentLanguage {
  private readonly router = inject(Router);

  readonly language = computed<Language>(() => {
    // A page is created before its navigation ends, so the running navigation comes first. Not its `finalUrl`: the
    // router sets that later without notifying the signal.
    const url = this.router.currentNavigation()?.extractedUrl ?? this.router.lastSuccessfulNavigation()?.finalUrl;
    return url ? languageFromUrl(url.toString()) : 'de';
  });
}
