import { ChangeDetectionStrategy, Component, inject, resource } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContentRepository } from '@core/content/content-repository';
import { PAGE_PATHS } from '@core/language/page-paths';
import { Language } from '@core/models/language';

const LANGUAGES: readonly Language[] = ['de', 'en'];

/** Shows every language at once, since one saved page answers all unknown addresses. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFound {
  private readonly repository = inject(ContentRepository);

  protected readonly homePaths = PAGE_PATHS.home;

  protected readonly texts = resource({
    loader: () =>
      Promise.all(
        LANGUAGES.map(async (language) => {
          const { notFound, navigation } = await this.repository.getContent(language);
          return { language, ...notFound, home: navigation.home };
        }),
      ),
  }).value;
}
