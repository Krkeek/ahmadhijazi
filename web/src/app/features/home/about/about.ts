import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { SiteContent } from '@core/models/site-content';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  readonly about = input.required<SiteContent['about']>();
}
