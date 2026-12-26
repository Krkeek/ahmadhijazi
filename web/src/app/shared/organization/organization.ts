import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-organization',
  templateUrl: './organization.html',
  styleUrl: './organization.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Organization {
  readonly name = input.required<string>();
  readonly website = input<string | null>(null);
  readonly logo = input<string | null>(null);
  readonly location = input<string>();
}
