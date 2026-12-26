import { Link } from './link';

export interface Project {
  readonly name: string;
  readonly description: string;
  readonly technologies: readonly string[];
  /** Opens the project itself. */
  readonly projectLink: Link | null;
  /** Further reading, such as a paper. */
  readonly links: readonly Link[];
}
