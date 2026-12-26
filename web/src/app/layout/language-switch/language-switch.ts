import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CurrentLanguage } from '@core/language/current-language';
import { HOME_PATH } from '@core/language/home-path';
import { Language } from '@core/models/language';

/** Link to the page in the other language. */
@Component({
  selector: 'app-language-switch',
  imports: [RouterLink],
  templateUrl: './language-switch.html',
  styleUrl: './language-switch.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitch {
  private readonly language = inject(CurrentLanguage).language;

  readonly label = input.required<string>();

  protected readonly otherLanguage = computed<Language>(() => (this.language() === 'de' ? 'en' : 'de'));
  protected readonly path = computed(() => HOME_PATH[this.otherLanguage()]);
}
