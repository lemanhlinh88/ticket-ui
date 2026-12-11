import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { comingSoonRoute } from '../shared/coming-soon/coming-soon.component';
import { EventListComponent } from './event-list/event-list.component';

/**
 * Các đường dẫn bên dưới đều nằm sau /events (khai báo ở app-routing.module.ts).
 * Chi tiết sự kiện mở bằng modal ngay trên trang danh sách, không có route riêng.
 */
const routes: Routes = [
  { path: '', title: 'Danh sách sự kiện', component: EventListComponent },
  comingSoonRoute('calendar', 'Lịch sự kiện', 'F24'),
  comingSoonRoute('map', 'Bản đồ địa điểm', 'F25')
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EventsRoutingModule { }
