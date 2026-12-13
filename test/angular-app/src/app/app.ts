import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import type { Shopper } from './shopper';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly greeting = input('Hello');
  readonly renamed = output<Shopper>();
  protected readonly shoppers = signal<Shopper[]>([{ id: 1, name: 'Ada' }]);
  protected readonly count = computed(() => this.shoppers().length);

  protected label(shopper: Shopper): string {
    switch (shopper.role ?? 'member') {
      case 'owner':
        return `${shopper.name} (owner)`;
      case 'member':
        return `${shopper.name} #${shopper.id}`;
    }
  }

  protected rename(shopper: Shopper): void {
    this.renamed.emit({ ...shopper, name: shopper.name.trim() });
  }
}
