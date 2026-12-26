import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { CurrentContent } from '@core/content/current-content';
import { ContactLinks } from '@layout/contact-links/contact-links';
import { LanguageSwitch } from '@layout/language-switch/language-switch';
import { ProfilePanel } from '@layout/profile-panel/profile-panel';
import { SectionNav } from '@layout/section-nav/section-nav';

@Component({
  selector: 'app-root',
  imports: [ContactLinks, LanguageSwitch, ProfilePanel, RouterOutlet, SectionNav],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly content = inject(CurrentContent).content;
}
