import { NgModule, Type } from '@angular/core';
import { STModule } from '@delon/abc/st';
import { SVModule } from '@delon/abc/sv';
import { SharedModule } from '@shared';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';

import { OrdersDetailComponent } from './detail/detail.component';
import { OrdersListComponent } from './list/list.component';
import { OrdersRoutingModule } from './orders-routing.module';

/**
 * Sinh bằng `ng g ng-alain:module orders`. Trang mới thêm bằng `npm run g -- ng-alain:tpl page <tên> -m=orders`:
 * schematic tự thêm component vào COMPONENTS và route vào orders-routing.module.ts.
 */
const COMPONENTS: Type<void>[] = [OrdersListComponent, OrdersDetailComponent];

/**
 * st (bảng) và sv (khung thông tin) của @delon/abc cùng các module ng-zorro đi kèm chỉ trang đơn hàng dùng.
 * OrdersModule được lazy-load nên code của chúng nằm trong chunk riêng, không làm nặng lần mở app đầu tiên.
 * (NzDrawerModule mà st cần nằm ở SharedModule, xem shared-zorro.ts.)
 */
const ORDERS_MODULES = [
  STModule,
  SVModule,
  NzAlertModule,
  NzBreadCrumbModule,
  NzCardModule,
  NzResultModule,
  NzTableModule,
  NzTagModule
];

@NgModule({
  imports: [SharedModule, OrdersRoutingModule, ...ORDERS_MODULES],
  declarations: COMPONENTS
})
export class OrdersModule { }
