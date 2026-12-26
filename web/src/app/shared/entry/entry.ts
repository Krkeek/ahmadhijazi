import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Organization } from '@shared/organization/organization';
import { TagList } from '@shared/tag-list/tag-list';

@Component({
  selector: 'app-entry',
  imports: [Organization, TagList],
  templateUrl: './entry.html',
  styleUrl: './entry.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Entry {
  readonly period = input.required<string>();
  readonly employmentType = input<string>();
  readonly location = input<string>();
  readonly title = input.required<string>();
  readonly organization = input<string>();
  readonly website = input<string | null>(null);
  readonly logo = input<string | null>(null);
  readonly description = input.required<string>();
  readonly technologies = input<readonly string[]>([]);
}
