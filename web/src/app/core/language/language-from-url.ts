import { Language } from '@core/models/language';

/** English under `/en`, German everywhere else. Expects an address without the domain, e.g. `/en#about`. */
export function languageFromUrl(url: string): Language {
  return /^\/en(?=[/?#]|$)/.test(url) ? 'en' : 'de';
}
