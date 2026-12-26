import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { PositionGroup } from './position-group';

describe('PositionGroup', () => {
  it('shows the company once, above a list of its positions', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(PositionGroup);
    const position = { period: '1842', employmentType: 'Full-time', description: 'Programs.', technologies: [] };
    fixture.componentRef.setInput('job', {
      company: 'Babbage',
      website: null,
      logo: null,
      location: 'London',
      positions: [
        { ...position, title: 'Programmer' },
        { ...position, title: 'Translator' },
      ],
    });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('app-organization')).toHaveLength(1);
    expect([...element.querySelectorAll('ol > li h3')].map((title) => title.textContent)).toEqual([
      'Programmer',
      'Translator',
    ]);
  });
});
