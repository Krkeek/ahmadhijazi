import { Injectable, computed, inject } from '@angular/core';
import { Router } from '@angular/router';

/** The address without the domain, already while the page for it is being created. */
@Injectable({ providedIn: 'root' })
export class CurrentUrl {
  private readonly router = inject(Router);

  readonly url = computed(() => {
    const url = this.router.currentNavigation()?.extractedUrl ?? this.router.lastSuccessfulNavigation()?.finalUrl;
    return url?.toString() ?? '/';
  });
}
