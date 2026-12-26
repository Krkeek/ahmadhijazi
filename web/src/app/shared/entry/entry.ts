import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Link } from '@core/models/link';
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
  readonly period = input<string>();
  readonly employmentType = input<string>();
  readonly location = input<string>();
  readonly title = input.required<string>();
  /** Shown as an icon beside the title, named by its label. */
  readonly titleLink = input<Link | null>(null);
  readonly organization = input<string>();
  readonly website = input<string | null>(null);
  readonly logo = input<string | null>(null);
  readonly description = input.required<string>();
  readonly technologies = input<readonly string[]>([]);
  readonly links = input<readonly Link[]>([]);
}
