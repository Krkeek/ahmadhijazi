export interface Job {
  readonly title: string;
  readonly company: string;
  readonly location: string;
  readonly period: string;
  readonly description: string;
  readonly technologies: readonly string[];
}
