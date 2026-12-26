import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { SiteContent } from '@core/models/site-content';
import { Entry } from '@shared/entry/entry';

@Component({
  selector: 'app-education',
  imports: [Entry],
  templateUrl: './education.html',
  styleUrl: './education.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Education {
  readonly education = input.required<SiteContent['education']>();
}
