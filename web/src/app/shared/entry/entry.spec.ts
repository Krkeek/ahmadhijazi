import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Entry } from './entry';

async function renderEntry(optionalInputs: Record<string, unknown> = {}) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  const fixture = TestBed.createComponent(Entry);
  fixture.componentRef.setInput('title', 'Programmer');
  fixture.componentRef.setInput('description', 'Wrote the first program.');
  for (const [name, value] of Object.entries(optionalInputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Entry', () => {
  it('shows the period, title, organization, description and technologies', async () => {
    const element = await renderEntry({
      period: '1842 – 1843',
      organization: 'Babbage',
      technologies: ['Analytical Engine'],
    });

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
    expect(element.querySelector('.facts')).toBeNull();
  });

  it('leaves out an empty description', async () => {
    const element = await renderEntry({ description: '' });

    expect(element.querySelector('p')).toBeNull();
  });

  it('shows the title link as a named icon beside the title', async () => {
    const element = await renderEntry({ titleLink: { label: 'Open the program', url: 'https://program.example/' } });

    const link = element.querySelector<HTMLAnchorElement>('h3 + a');
    expect(link?.href).toBe('https://program.example/');
    expect(link?.getAttribute('aria-label')).toBe('Open the program');
    expect(link?.target).toBe('_blank');
  });

  it('shows links that open in a new tab', async () => {
    const element = await renderEntry({ links: [{ label: 'Read the notes', url: 'https://notes.example/' }] });

    const link = element.querySelector('a');
    expect(link?.textContent).toBe('Read the notes');
    expect(link?.href).toBe('https://notes.example/');
    expect(link?.target).toBe('_blank');
  });
});
