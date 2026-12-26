import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { CurrentLanguage } from '@core/language/current-language';
import { CurrentPage } from '@core/language/current-page';
import { PAGE_PATHS } from '@core/language/page-paths';
import { SiteContent } from '@core/models/site-content';

import { sectionInView } from './section-in-view';

const SECTIONS = ['about', 'experience', 'education', 'projects'] as const;

@Component({
  selector: 'app-section-nav',
  imports: [RouterLink],
  templateUrl: './section-nav.html',
  styleUrl: './section-nav.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionNav {
  private readonly router = inject(Router);
  private readonly language = inject(CurrentLanguage).language;
  private readonly page = inject(CurrentPage).page;
  private readonly document = inject(DOCUMENT);

  private readonly fragment = computed(() => this.router.lastSuccessfulNavigation()?.finalUrl?.fragment);
  private readonly inView = signal<(typeof SECTIONS)[number] | undefined>(undefined);

  readonly content = input.required<SiteContent>();

  protected readonly sections = SECTIONS;

  protected readonly homePath = computed(() => PAGE_PATHS.home[this.language()]);

  protected readonly currentSection = computed(() => {
    if (this.page() !== 'home') return undefined;
    return this.inView() ?? SECTIONS.find((section) => section === this.fragment()) ?? SECTIONS[0];
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const update = () => this.updateInView();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      });
    });
    afterRenderEffect(() => {
      this.content();
      this.page();
      this.updateInView();
    });
  }

  private updateInView(): void {
    const { scrollY, innerHeight } = window;
    const positions = SECTIONS.flatMap((name) => {
      const element = this.document.getElementById(name);
      return element ? [{ name, top: element.getBoundingClientRect().top + scrollY }] : [];
    });
    const maxScrollY = this.document.documentElement.scrollHeight - innerHeight;
    this.inView.set(sectionInView(positions, { scrollY, maxScrollY, viewportHeight: innerHeight }, this.fragment()));
  }
}
