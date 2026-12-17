import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { OrdersDetailComponent } from './detail/detail.component';
import { OrdersListComponent } from './list/list.component';

const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', title: 'Đơn hàng', component: OrdersListComponent },
  { path: 'detail/:id', title: 'Chi tiết đơn hàng', component: OrdersDetailComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OrdersRoutingModule { }
