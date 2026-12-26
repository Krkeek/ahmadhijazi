import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { PointerLight } from './pointer-light';

describe('PointerLight', () => {
  it('follows the pointer and goes out when it leaves the page', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(PointerLight);
    const element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
    expect(element.classList).not.toContain('lit');

    document.dispatchEvent(new MouseEvent('pointermove', { clientX: 120, clientY: 80 }));
    await fixture.whenStable();
    expect(element.classList).toContain('lit');
    expect(element.style.getPropertyValue('--x')).toBe('120px');
    expect(element.style.getPropertyValue('--y')).toBe('80px');

    document.dispatchEvent(new MouseEvent('mouseleave'));
    await fixture.whenStable();
    expect(element.classList).not.toContain('lit');
  });
});
