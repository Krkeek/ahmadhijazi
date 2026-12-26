import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CurrentLanguage } from '@core/language/current-language';
import { CurrentPage } from '@core/language/current-page';
import { PAGE_PATHS } from '@core/language/page-paths';
import { Language } from '@core/models/language';

/** Link to the same page in the other language, or to the home page from an unknown address. */
@Component({
  selector: 'app-language-switch',
  imports: [RouterLink],
  templateUrl: './language-switch.html',
  styleUrl: './language-switch.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitch {
  private readonly language = inject(CurrentLanguage).language;
  private readonly page = inject(CurrentPage).page;

  readonly label = input.required<string>();

  protected readonly otherLanguage = computed<Language>(() => (this.language() === 'de' ? 'en' : 'de'));
  /** Starts with the visible code, so that voice control finds the link by what it shows. */
  protected readonly name = computed(() => `${this.otherLanguage().toUpperCase()} – ${this.label()}`);
  protected readonly path = computed(() => PAGE_PATHS[this.page() ?? 'home'][this.otherLanguage()]);
}
