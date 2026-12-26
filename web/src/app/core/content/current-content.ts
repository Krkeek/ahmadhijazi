import { Injectable, inject, linkedSignal, resource } from '@angular/core';

import { CurrentLanguage } from '@core/language/current-language';
import { SiteContent } from '@core/models/site-content';

import { ContentRepository } from './content-repository';

@Injectable({ providedIn: 'root' })
export class CurrentContent {
  private readonly repository = inject(ContentRepository);

  private readonly loaded = resource({
    params: inject(CurrentLanguage).language,
    loader: ({ params: language }) => this.repository.getContent(language),
  });

  private readonly latest = linkedSignal<SiteContent | undefined, SiteContent | undefined>({
    source: this.loaded.value,
    computation: (content, previous) => content ?? previous?.value,
  });

  readonly content = this.latest.asReadonly();
}
