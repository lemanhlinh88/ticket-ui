import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';

import { EventListComponent } from './events/event-list/event-list.component';
import { LayoutComponent } from './layout/layout.component';
import { ComingSoonComponent } from './pages/coming-soon/coming-soon.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { UiKitComponent } from './pages/ui-kit/ui-kit.component';

/** Route cho mục menu chưa làm: hiện trang tạm, ghi bước sẽ làm trong kế hoạch. */
function comingSoon(path: string, title: string, step: string): Route {
  return { path, title, component: ComingSoonComponent, data: { step } };
}

const routes: Routes = [
  {
    // Mọi trang con nằm trong khung LayoutComponent (sidebar + header).
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'events', pathMatch: 'full' },
      { path: 'events', title: 'Danh sách sự kiện', component: EventListComponent },
      comingSoon('dashboard', 'Bảng điều khiển', 'F27'),
      comingSoon('events/calendar', 'Lịch sự kiện', 'F24'),
      comingSoon('events/map', 'Bản đồ địa điểm', 'F25'),
      comingSoon('orders', 'Đơn hàng', 'F9'),
      comingSoon('surveys', 'Khảo sát', 'F26'),
      comingSoon('approvals', 'Duyệt sự kiện', 'F28'),
      comingSoon('users', 'Người dùng', 'F14'),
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
