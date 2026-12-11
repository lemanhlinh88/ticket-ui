import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LayoutComponent } from './layout/layout.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { UiKitComponent } from './pages/ui-kit/ui-kit.component';
import { comingSoonRoute } from './shared/coming-soon/coming-soon.component';

const routes: Routes = [
  {
    // Mọi trang con nằm trong khung LayoutComponent (sidebar + header).
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'events', pathMatch: 'full' },
      {
        // Lazy-load: chỉ tải code của EventsModule khi mở /events lần đầu.
        path: 'events',
        loadChildren: () => import('./events/events.module').then(module => module.EventsModule)
      },
      comingSoonRoute('dashboard', 'Bảng điều khiển', 'F27'),
      comingSoonRoute('orders', 'Đơn hàng', 'F9'),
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
