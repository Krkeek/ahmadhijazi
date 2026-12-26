import { ChangeDetectionStrategy, Component, inject, linkedSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { CurrentContent } from '@core/content/current-content';
import { SiteContent } from '@core/models/site-content';
import { ContactLinks } from '@layout/contact-links/contact-links';
import { LanguageSwitch } from '@layout/language-switch/language-switch';
import { LegalLinks } from '@layout/legal-links/legal-links';
import { PointerLight } from '@layout/pointer-light/pointer-light';
import { ProfilePanel } from '@layout/profile-panel/profile-panel';
import { SectionNav } from '@layout/section-nav/section-nav';

@Component({
  selector: 'app-root',
  imports: [ContactLinks, LanguageSwitch, LegalLinks, PointerLight, ProfilePanel, RouterOutlet, SectionNav],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.glitching]': 'glitching()',
    '(animationend)': 'glitching.set(false)',
  },
})
export class App {
  protected readonly content = inject(CurrentContent).content;

  protected readonly glitching = linkedSignal<SiteContent | undefined, boolean>({
    source: this.content,
    computation: (_, previous) => previous?.source !== undefined,
  });
}
