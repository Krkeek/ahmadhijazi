import { PageName } from '@core/models/page-name';
import { SiteContent } from '@core/models/site-content';

export function pageTitle(content: SiteContent, page: PageName | undefined): string {
  const { name, role } = content.profile;
  if (page === 'home') return `${name} – ${role}`;
  return `${content[page ?? 'notFound'].title} – ${name}`;
}
