import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ProfilePanel } from './profile-panel';

describe('ProfilePanel', () => {
  it('shows name, role and summary', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(ProfilePanel);
    fixture.componentRef.setInput('profile', {
      name: 'Ada',
      role: 'Engineer',
      location: 'London',
      summary: 'Writes programs.',
      links: [],
    });
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toBe('Ada');
    expect(element.querySelector('.role')?.textContent).toBe('Engineer');
    expect(element.querySelector('.summary')?.textContent).toBe('Writes programs.');
  });
});
