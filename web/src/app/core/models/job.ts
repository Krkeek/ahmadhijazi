import { Position } from './position';

export interface Job {
  readonly company: string;
  readonly website: string | null;
  readonly logo: string | null;
  readonly location: string;
  readonly positions: readonly Position[];
}
