import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { CurrentLanguage } from '@core/language/current-language';
import { PAGE_PATHS } from '@core/language/page-paths';
import { SiteContent } from '@core/models/site-content';

@Component({
  selector: 'app-legal-links',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './legal-links.html',
  styleUrl: './legal-links.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalLinks {
  readonly content = input.required<SiteContent>();

  protected readonly language = inject(CurrentLanguage).language;
  protected readonly pages = ['legalNotice', 'privacy'] as const;
  protected readonly paths = PAGE_PATHS;
}
