import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { CurrentLanguage } from '@core/language/current-language';
import { CurrentPage } from '@core/language/current-page';
import { PAGE_PATHS } from '@core/language/page-paths';
import { SiteContent } from '@core/models/site-content';

@Component({
  selector: 'app-section-nav',
  imports: [RouterLink],
  templateUrl: './section-nav.html',
  styleUrl: './section-nav.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionNav {
  private readonly router = inject(Router);
  private readonly language = inject(CurrentLanguage).language;
  private readonly page = inject(CurrentPage).page;

  readonly content = input.required<SiteContent>();

  protected readonly sections = ['about', 'experience', 'education', 'projects'] as const;

  protected readonly homePath = computed(() => PAGE_PATHS.home[this.language()]);

  protected readonly currentSection = computed(() => {
    if (this.page() !== 'home') return undefined;
    const fragment = this.router.lastSuccessfulNavigation()?.finalUrl?.fragment;
    return this.sections.find((section) => section === fragment) ?? this.sections[0];
  });
}
