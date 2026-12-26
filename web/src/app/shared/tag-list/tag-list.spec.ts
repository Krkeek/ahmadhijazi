import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { TagList } from './tag-list';

describe('TagList', () => {
  it('shows every tag as a list item', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(TagList);
    fixture.componentRef.setInput('tags', ['Angular', 'C#']);
    await fixture.whenStable();

    const items = [...(fixture.nativeElement as HTMLElement).querySelectorAll('li')].map((item) => item.textContent);
    expect(items).toEqual(['Angular', 'C#']);
  });
});
