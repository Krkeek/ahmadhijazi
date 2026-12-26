import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Entry } from './entry';

async function renderEntry(optionalInputs: Record<string, unknown> = {}) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  const fixture = TestBed.createComponent(Entry);
  fixture.componentRef.setInput('period', '1842 – 1843');
  fixture.componentRef.setInput('title', 'Programmer');
  fixture.componentRef.setInput('description', 'Wrote the first program.');
  for (const [name, value] of Object.entries(optionalInputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Entry', () => {
  it('shows the period, title, organization, description and technologies', async () => {
    const element = await renderEntry({ organization: 'Babbage', technologies: ['Analytical Engine'] });

    expect(element.querySelector('h3')?.textContent).toBe('Programmer');
    expect([...element.querySelectorAll('p')].map((paragraph) => paragraph.textContent.trim())).toEqual([
      '1842 – 1843',
      'Babbage',
      'Wrote the first program.',
    ]);
    expect(element.querySelector('li')?.textContent).toBe('Analytical Engine');
  });

  it('leaves out everything optional when it is missing', async () => {
    const element = await renderEntry();

    expect(element.querySelector('ul')).toBeNull();
    expect(element.querySelector('app-organization')).toBeNull();
    expect(element.querySelectorAll('.facts p')).toHaveLength(1);
  });
});
