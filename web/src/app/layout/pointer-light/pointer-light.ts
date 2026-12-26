import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-pointer-light',
  templateUrl: './pointer-light.html',
  styleUrl: './pointer-light.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '[class.lit]': 'lit()',
    '[style.--x.px]': 'position()?.x',
    '[style.--y.px]': 'position()?.y',
    '(document:pointermove)': 'follow($event)',
    '(document:mouseleave)': 'lit.set(false)',
  },
})
export class PointerLight {
  protected readonly lit = signal(false);
  protected readonly position = signal<{ x: number; y: number } | undefined>(undefined);

  protected follow(event: PointerEvent): void {
    this.position.set({ x: event.clientX, y: event.clientY });
    this.lit.set(true);
  }
}
