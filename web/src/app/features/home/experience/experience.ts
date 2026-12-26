import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { SiteContent } from '@core/models/site-content';
import { Entry } from '@shared/entry/entry';

import { PositionGroup } from './position-group/position-group';

@Component({
  selector: 'app-experience',
  imports: [Entry, PositionGroup],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Experience {
  readonly experience = input.required<SiteContent['experience']>();
}
