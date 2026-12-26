export interface SectionPosition<Name extends string> {
  readonly name: Name;
  /** Distance from the top of the page, in pixels. */
  readonly top: number;
}

export interface ScrollState {
  readonly scrollY: number;
  readonly maxScrollY: number;
  readonly viewportHeight: number;
}

const TOLERANCE = 1;

export function sectionInView<Name extends string>(
  sections: readonly SectionPosition<Name>[],
  { scrollY, maxScrollY, viewportHeight }: ScrollState,
  linkedSection?: string | null,
): Name | undefined {
  const linked = sections.find(({ name }) => name === linkedSection);
  if (linked && Math.abs(scrollY - Math.min(linked.top, maxScrollY)) <= TOLERANCE) return linked.name;

  const progress = maxScrollY > 0 ? scrollY / maxScrollY : 0;
  const readingLine = scrollY + progress * viewportHeight;
  return (sections.filter(({ top }) => top <= readingLine).at(-1) ?? sections.at(0))?.name;
}
