import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CurrentContent } from '@core/content/current-content';
import { CurrentLanguage } from '@core/language/current-language';
import { PAGE_PATHS } from '@core/language/page-paths';
import { LegalPageName } from '@core/models/page-name';

@Component({
  selector: 'app-legal-page',
  imports: [RouterLink],
  templateUrl: './legal-page.html',
  styleUrl: './legal-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalPage {
  private readonly language = inject(CurrentLanguage).language;

  readonly page = input.required<LegalPageName>();

  protected readonly content = inject(CurrentContent).content;
  protected readonly homePath = computed(() => PAGE_PATHS.home[this.language()]);
}
