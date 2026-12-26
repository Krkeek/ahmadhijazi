import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { SiteContent } from '@core/models/site-content';
import { Entry } from '@shared/entry/entry';

@Component({
  selector: 'app-projects',
  imports: [Entry],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Projects {
  readonly projects = input.required<SiteContent['projects']>();
}
