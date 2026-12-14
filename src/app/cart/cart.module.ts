import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { SharedModule } from '../shared/shared.module';
import { CartSummaryComponent } from './cart-summary/cart-summary.component';

/**
 * Giao diện giỏ vé. CartStore không nằm ở đây: nó là service `providedIn: 'root'`,
 * nên module nào cũng inject được mà không cần import CartModule.
 */
@NgModule({
  declarations: [CartSummaryComponent],
  imports: [CommonModule, SharedModule],
  exports: [CartSummaryComponent]
})
export class CartModule { }
