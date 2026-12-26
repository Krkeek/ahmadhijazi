import { Link } from './link';

export interface LegalText {
  readonly title: string;
  readonly sections: readonly LegalSection[];
}

export interface LegalSection {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly links: readonly Link[];
}
