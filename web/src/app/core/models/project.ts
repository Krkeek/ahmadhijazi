import { Link } from './link';

export interface Project {
  readonly name: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly links: readonly Link[];
}
