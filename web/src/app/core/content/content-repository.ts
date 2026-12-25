import { Language } from '@core/models/language';
import { SiteContent } from '@core/models/site-content';

/** Where the texts come from. Asynchronous, so that a backend can replace the files without changing the callers. */
export abstract class ContentRepository {
  abstract getContent(language: Language): Promise<SiteContent>;
}
