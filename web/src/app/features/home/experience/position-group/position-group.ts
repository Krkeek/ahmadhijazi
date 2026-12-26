import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Job } from '@core/models/job';
import { Entry } from '@shared/entry/entry';
import { Organization } from '@shared/organization/organization';

@Component({
  selector: 'app-position-group',
  imports: [Entry, Organization],
  templateUrl: './position-group.html',
  styleUrl: './position-group.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PositionGroup {
  readonly job = input.required<Job>();
}
