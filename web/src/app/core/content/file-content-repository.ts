import { Injectable } from '@angular/core';

import { Language } from '@core/models/language';
import { SiteContent } from '@core/models/site-content';

import { ContentRepository } from './content-repository';
import { DE_CONTENT } from './de.content';
import { EN_CONTENT } from './en.content';

const CONTENT: Readonly<Record<Language, SiteContent>> = { de: DE_CONTENT, en: EN_CONTENT };

@Injectable()
export class FileContentRepository extends ContentRepository {
  override getContent(language: Language): Promise<SiteContent> {
    return Promise.resolve(CONTENT[language]);
  }
}
