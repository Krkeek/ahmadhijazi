import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Education } from './education';

describe('Education', () => {
  it('shows the title and every entry in a section the navigation can link to', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Education);
    fixture.componentRef.setInput('education', {
      title: 'Degrees of Ada',
      degrees: [
        {
          title: 'Mathematics',
          school: 'Home',
          website: 'https://home.example/',
          logo: '/logos/home.svg',
          location: 'London',
          period: '1840 – 1842',
          description: 'Calculus.',
        },
        {
          title: 'Music',
          school: 'Harp school',
          website: null,
          logo: null,
          location: 'Kent',
          period: '1838',
          description: 'Harp.',
        },
      ],
    });
    await fixture.whenStable();

    const section = (fixture.nativeElement as HTMLElement).querySelector('section#education');
    const heading = section?.querySelector('h2');
    expect(heading?.textContent).toBe('Degrees of Ada');
    expect(section?.getAttribute('aria-labelledby')).toBe(heading?.id);
    const entries = [...(section?.querySelectorAll('app-entry') ?? [])].map((entry) =>
      [...entry.querySelectorAll('h3, p, li')].map((part) => part.textContent.trim()),
    );
    expect(entries).toEqual([
      ['1840 – 1842', 'Mathematics', 'Home', 'London', 'Calculus.'],
      ['1838', 'Music', 'Harp school', 'Kent', 'Harp.'],
    ]);
    const logos = [...(section?.querySelectorAll<HTMLElement>('.logo') ?? [])].map((logo) =>
      logo.style.getPropertyValue('--logo'),
    );
    expect(logos).toEqual(['url(/logos/home.svg)']);
    const websites = [...(section?.querySelectorAll('a') ?? [])].map((link) => link.href);
    expect(websites).toEqual(['https://home.example/']);
  });
});
