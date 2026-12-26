import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { About } from './about';

describe('About', () => {
  it('shows the title and every paragraph in a section the navigation can link to', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(About);
    fixture.componentRef.setInput('about', { title: 'About Ada', paragraphs: ['Writes programs.', 'Likes maths.'] });
    await fixture.whenStable();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section#about');
    const heading = section?.querySelector('h2');
    expect(heading?.textContent).toBe('About Ada');
    expect(section?.getAttribute('aria-labelledby')).toBe(heading?.id);
    expect([...(section?.querySelectorAll('p') ?? [])].map((paragraph) => paragraph.textContent)).toEqual([
      'Writes programs.',
      'Likes maths.',
    ]);
  });
});
