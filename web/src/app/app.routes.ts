import { Routes } from '@angular/router';

import { Home } from '@features/home/home';
import { LegalPage } from '@features/legal/legal-page/legal-page';
import { NotFound } from '@features/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'en', component: Home },
  { path: 'impressum', component: LegalPage, data: { page: 'legalNotice' } },
  { path: 'en/legal-notice', component: LegalPage, data: { page: 'legalNotice' } },
  { path: 'datenschutz', component: LegalPage, data: { page: 'privacy' } },
  { path: 'en/privacy', component: LegalPage, data: { page: 'privacy' } },
  { path: '404', component: NotFound },
  { path: '**', component: NotFound },
];
