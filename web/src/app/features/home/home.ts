import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { CurrentContent } from '@core/content/current-content';

import { About } from './about/about';
import { Education } from './education/education';
import { Experience } from './experience/experience';
import { Projects } from './projects/projects';

@Component({
  selector: 'app-home',
  imports: [About, Experience, Education, Projects],
  templateUrl: './home.html',
  styleUrl: './home.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly content = inject(CurrentContent).content;
}
