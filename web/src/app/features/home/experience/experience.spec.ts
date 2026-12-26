import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Experience } from './experience';

describe('Experience', () => {
  it('shows every company once with all its positions in a section the navigation can link to', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Experience);
    fixture.componentRef.setInput('experience', {
      title: 'Jobs of Ada',
      jobs: [
        {
          company: 'Babbage',
          website: 'https://babbage.example/',
          logo: '/logos/babbage.svg',
          location: 'London',
          positions: [
            {
              title: 'Programmer',
              period: '1842 – 1843',
              employmentType: 'Full-time',
              description: 'Wrote the first program.',
              technologies: ['Analytical Engine'],
            },
            {
              title: 'Translator',
              period: '1841',
              employmentType: 'Student',
              description: 'Translated a paper.',
              technologies: [],
            },
          ],
        },
        {
          company: 'Taylor',
          website: null,
          logo: null,
          location: 'Kent',
          positions: [
            { title: 'Writer', period: '1843', employmentType: 'Part-time', description: 'Notes.', technologies: [] },
          ],
        },
      ],
    });
    await fixture.whenStable();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section#experience');
    const heading = section?.querySelector('h2');
    expect(heading?.textContent).toBe('Jobs of Ada');
    expect(section?.getAttribute('aria-labelledby')).toBe(heading?.id);
    const jobs = [...(section?.querySelectorAll('section > ul > li') ?? [])].map((job) =>
      [...job.querySelectorAll('h3, p')].map((part) => part.textContent.trim()),
    );
    expect(jobs).toEqual([
      [
        ...['Babbage', 'London'],
        ...['1842 – 1843', 'Full-time', 'Programmer', 'Wrote the first program.'],
        ...['1841', 'Student', 'Translator', 'Translated a paper.'],
      ],
      ['1843', 'Part-time', 'Writer', 'Taylor', 'Kent', 'Notes.'],
    ]);
  });
});
