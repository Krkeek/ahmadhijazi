import { Injectable, computed, inject } from '@angular/core';

import { Language } from '@core/models/language';

import { CurrentUrl } from './current-url';
import { languageFromUrl } from './language-from-url';

/** The language the address means. Components read it from here instead of looking at the address themselves. */
@Injectable({ providedIn: 'root' })
export class CurrentLanguage {
  private readonly url = inject(CurrentUrl).url;

  readonly language = computed<Language>(() => languageFromUrl(this.url()));
}
