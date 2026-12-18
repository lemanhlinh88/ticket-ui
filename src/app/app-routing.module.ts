import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LayoutBasicComponent } from './layout/basic/layout-basic.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { UiKitComponent } from './pages/ui-kit/ui-kit.component';
import { comingSoonRoute } from './shared/coming-soon/coming-soon.component';

const routes: Routes = [
  {
    // Mọi trang con nằm trong khung LayoutBasicComponent (layout-default của ng-alain).
    path: '',
    component: LayoutBasicComponent,
    children: [
      { path: '', redirectTo: 'events', pathMatch: 'full' },
      {
        // Lazy-load: chỉ tải code của EventsModule khi mở /events lần đầu.
        path: 'events',
        loadChildren: () => import('./events/events.module').then(module => module.EventsModule)
      },
      comingSoonRoute('dashboard', 'Bảng điều khiển', 'F27'),
      {
        // Module sinh bằng schematic của ng-alain (xem _cli-tpl/README.md).
        path: 'orders',
        loadChildren: () => import('./orders/orders.module').then(module => module.OrdersModule)
      },
      {
        // Báo cáo dùng ag-grid enterprise nên tách chunk riêng, chỉ tải khi mở.
        path: 'reports',
        loadChildren: () => import('./reports/reports.module').then(module => module.ReportsModule)
      },
      comingSoonRoute('surveys', 'Khảo sát', 'F26'),
      comingSoonRoute('approvals', 'Duyệt sự kiện', 'F28'),
      comingSoonRoute('users', 'Người dùng', 'F14'),
      { path: 'ui-kit', title: 'Bộ giao diện', component: UiKitComponent },
      { path: '**', title: 'Không tìm thấy trang', component: NotFoundComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
