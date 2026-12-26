import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Projects } from './projects';

describe('Projects', () => {
  it('shows the title and every project in a section the navigation can link to', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Projects);
    fixture.componentRef.setInput('projects', {
      title: 'Projects of Ada',
      items: [
        {
          name: 'Notes',
          description: 'The first program.',
          technologies: ['Analytical Engine'],
          projectLink: { label: 'Open the program', url: 'https://program.example/' },
          links: [{ label: 'Read the notes', url: 'https://notes.example/' }],
        },
        { name: 'Flyology', description: 'A flying machine.', technologies: ['Steam'], projectLink: null, links: [] },
      ],
    });
    await fixture.whenStable();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section#projects');
    const heading = section?.querySelector('h2');
    expect(heading?.textContent).toBe('Projects of Ada');
    expect(section?.getAttribute('aria-labelledby')).toBe(heading?.id);
    const entries = [...(section?.querySelectorAll('app-entry') ?? [])].map((entry) =>
      [...entry.querySelectorAll('h3, p, li')].map((part) => part.textContent.trim()),
    );
    expect(entries).toEqual([
      ['Notes', 'The first program.', 'Analytical Engine', 'Read the notes'],
      ['Flyology', 'A flying machine.', 'Steam'],
    ]);
    const urls = [...(section?.querySelectorAll('a') ?? [])].map((link) => link.href);
    expect(urls).toEqual(['https://program.example/', 'https://notes.example/']);
  });
});
