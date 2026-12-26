import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ContactLinks } from './contact-links';

describe('ContactLinks', () => {
  it('shows each link as a logo that opens in a new tab', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(ContactLinks);
    fixture.componentRef.setInput('links', [
      { label: 'Example', url: 'https://example.com/ada', logo: '/logos/example.svg' },
    ]);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('img')?.alt).toBe('Example');
    expect(element.querySelector('img')?.getAttribute('src')).toBe('/logos/example.svg');
    expect(element.querySelector('a')?.getAttribute('href')).toBe('https://example.com/ada');
    expect(element.querySelector('a')?.target).toBe('_blank');
  });

  it('opens the mail program without a new tab', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(ContactLinks);
    fixture.componentRef.setInput('links', [
      { label: 'Email', url: 'mailto:ada@example.com', logo: '/logos/example.svg' },
    ]);
    await fixture.whenStable();

    const link = (fixture.nativeElement as HTMLElement).querySelector('a');
    expect(link?.getAttribute('href')).toBe('mailto:ada@example.com');
    expect(link?.hasAttribute('target')).toBe(false);
  });
});
