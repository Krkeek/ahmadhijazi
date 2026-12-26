import { DOCUMENT, EnvironmentProviders, effect, inject, provideEnvironmentInitializer } from '@angular/core';
import { Title } from '@angular/platform-browser';

import { CurrentContent } from '@core/content/current-content';
import { CurrentLanguage } from '@core/language/current-language';
import { CurrentPage } from '@core/language/current-page';

import { HeadTag, headTags } from './head-tags';
import { pageTitle } from './page-title';

const MARKER = 'data-page-metadata';

export function providePageMetadata(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    const document = inject(DOCUMENT);
    const title = inject(Title);
    const { content } = inject(CurrentContent);
    const { language } = inject(CurrentLanguage);
    const { page } = inject(CurrentPage);
    effect(() => {
      const texts = content();
      if (!texts) return;
      title.setTitle(pageTitle(texts, page()));
      document.head.querySelectorAll(`[${MARKER}]`).forEach((element) => element.remove());
      for (const tag of headTags(texts, language(), page())) document.head.appendChild(createElement(document, tag));
    });
  });
}

function createElement(document: Document, { name, attributes, text }: HeadTag): HTMLElement {
  const element = document.createElement(name);
  element.setAttribute(MARKER, '');
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  if (text) element.textContent = text;
  return element;
}
