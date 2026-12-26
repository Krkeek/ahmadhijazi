import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { CurrentLanguage } from '@core/language/current-language';
import { HOME_PATH } from '@core/language/home-path';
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

  readonly content = input.required<SiteContent>();

  protected readonly sections = ['about', 'experience', 'education', 'projects'] as const;

  protected readonly homePath = computed(() => HOME_PATH[this.language()]);

  protected readonly currentSection = computed(() => {
    const fragment = this.router.lastSuccessfulNavigation()?.finalUrl?.fragment;
    return this.sections.find((section) => section === fragment) ?? this.sections[0];
  });
}
