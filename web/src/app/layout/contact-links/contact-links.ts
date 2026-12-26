import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { ProfileLink } from '@core/models/profile-link';

@Component({
  selector: 'app-contact-links',
  templateUrl: './contact-links.html',
  styleUrl: './contact-links.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactLinks {
  readonly links = input.required<readonly ProfileLink[]>();
}
