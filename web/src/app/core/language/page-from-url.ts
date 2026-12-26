import { PageName } from '@core/models/page-name';

import { PAGE_PATHS } from './page-paths';

export function pageFromUrl(url: string): PageName | undefined {
  const path = url.replace(/[?#].*$/, '').replace(/(?<=.)\/$/, '');
  const pages = Object.keys(PAGE_PATHS) as PageName[];
  return pages.find((page) => Object.values(PAGE_PATHS[page]).includes(path));
}
