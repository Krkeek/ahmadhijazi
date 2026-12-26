import { sectionInView } from './section-in-view';

const SECTIONS = [
  { name: 'about', top: 0 },
  { name: 'experience', top: 500 },
  { name: 'education', top: 1500 },
  { name: 'projects', top: 1800 },
] as const;

const at = (scrollY: number) => ({ scrollY, maxScrollY: 1200, viewportHeight: 800 });

describe('sectionInView', () => {
  it.each([
    [0, 'about'],
    [299, 'about'],
    [300, 'experience'],
    [899, 'experience'],
    [900, 'education'],
    [1200, 'projects'],
  ])('finds the section being read at %i px', (scrollY, section) => {
    expect(sectionInView(SECTIONS, at(scrollY))).toBe(section);
  });

  it('prefers the linked section where its link leads, even if it cannot reach the top', () => {
    expect(sectionInView(SECTIONS, at(1200), 'education')).toBe('education');
  });

  it('forgets the linked section after scrolling on', () => {
    expect(sectionInView(SECTIONS, at(1200), 'experience')).toBe('projects');
    expect(sectionInView(SECTIONS, at(0), 'education')).toBe('about');
  });

  it('stays on the first section when the page is too short to scroll', () => {
    expect(sectionInView(SECTIONS, { scrollY: 0, maxScrollY: 0, viewportHeight: 3000 })).toBe('about');
  });

  it('finds nothing on a page without sections', () => {
    expect(sectionInView([], at(0))).toBeUndefined();
  });
});
