import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { Home } from './home';

describe('Home', () => {
  it('renders', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();

    expect(fixture.componentInstance).toBeInstanceOf(Home);
  });
});
