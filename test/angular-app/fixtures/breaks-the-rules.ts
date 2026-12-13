import { Component } from '@angular/core';
import { Shopper } from '../src/app/shopper';

// Every line below breaks one rule check-configs.mjs expects.
@Component({
  selector: 'shop-list',
  template: '<p>inline</p>',
})
export class ShopList {
  load(): Promise<Shopper> {
    return Promise.resolve({ id: 1, name: 'Ada' });
  }

  start(): void {
    this.load();
  }
}
