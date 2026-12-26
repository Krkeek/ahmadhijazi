import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Organization } from './organization';

async function renderOrganization(optionalInputs: Record<string, unknown> = {}) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  const fixture = TestBed.createComponent(Organization);
  fixture.componentRef.setInput('name', 'Babbage');
  for (const [name, value] of Object.entries(optionalInputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('Organization', () => {
  it('shows the logo, the name as a link to the website, and the location', async () => {
    const element = await renderOrganization({
      website: 'https://babbage.example/',
      logo: '/logos/babbage.svg',
      location: 'London',
    });

    const logo = element.querySelector<HTMLElement>('.logo');
    expect(logo?.style.getPropertyValue('--logo')).toBe('url(/logos/babbage.svg)');
    const link = element.querySelector('a');
    expect(link?.textContent).toBe('Babbage');
    expect(link?.href).toBe('https://babbage.example/');
    expect(element.querySelector('.location')?.textContent).toBe('London');
  });

  it('shows only the name when the rest is missing', async () => {
    const element = await renderOrganization();

    expect(element.textContent.trim()).toBe('Babbage');
    expect(element.querySelector('.logo, a, .location')).toBeNull();
  });
});
