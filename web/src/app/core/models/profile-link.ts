import { Link } from './link';

/** A link shown as a logo. Its label is read out by screen readers and shown on hover. */
export interface ProfileLink extends Link {
  /** Address of the image file, e.g. `/logos/github.svg`. */
  readonly logo: string;
}
