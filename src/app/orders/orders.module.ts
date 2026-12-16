import { NgModule, Type } from '@angular/core';
import { SharedModule } from '@shared';

import { OrdersListComponent } from './list/list.component';
import { OrdersRoutingModule } from './orders-routing.module';

/**
 * Sinh bằng `ng g ng-alain:module orders`. Trang mới thêm bằng `npm run g -- ng-alain:tpl page <tên> -m=orders`:
 * schematic tự thêm component vào COMPONENTS và route vào orders-routing.module.ts.
 */
const COMPONENTS: Type<void>[] = [OrdersListComponent];

@NgModule({
  imports: [SharedModule, OrdersRoutingModule],
  declarations: COMPONENTS
})
export class OrdersModule { }
