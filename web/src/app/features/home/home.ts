import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { CurrentContent } from '@core/content/current-content';

import { About } from './about/about';

@Component({
  selector: 'app-home',
  imports: [About],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly content = inject(CurrentContent).content;
}
