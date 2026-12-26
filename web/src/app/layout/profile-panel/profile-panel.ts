import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { SiteContent } from '@core/models/site-content';

@Component({
  selector: 'app-profile-panel',
  templateUrl: './profile-panel.html',
  styleUrl: './profile-panel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePanel {
  readonly profile = input.required<SiteContent['profile']>();
}
