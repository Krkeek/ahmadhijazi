import { Degree } from './degree';
import { Job } from './job';
import { Link } from './link';
import { Project } from './project';
import { SpokenLanguage } from './spoken-language';

/** Every text of the site in one language. No field is optional, so a missing translation fails the build. */
export interface SiteContent {
  readonly profile: {
    readonly name: string;
    readonly role: string;
    readonly location: string;
    readonly summary: string;
    readonly links: readonly Link[];
  };
  readonly about: {
    readonly title: string;
    readonly paragraphs: readonly string[];
  };
  readonly experience: {
    readonly title: string;
    readonly jobs: readonly Job[];
  };
  readonly education: {
    readonly title: string;
    readonly degrees: readonly Degree[];
  };
  readonly spokenLanguages: {
    readonly title: string;
    readonly items: readonly SpokenLanguage[];
  };
  readonly projects: {
    readonly title: string;
    readonly items: readonly Project[];
  };
}
