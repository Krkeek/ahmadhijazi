import { Injectable, computed, inject } from '@angular/core';

import { PageName } from '@core/models/page-name';

import { CurrentUrl } from './current-url';
import { pageFromUrl } from './page-from-url';

@Injectable({ providedIn: 'root' })
export class CurrentPage {
  private readonly url = inject(CurrentUrl).url;

  readonly page = computed<PageName | undefined>(() => pageFromUrl(this.url()));
}
