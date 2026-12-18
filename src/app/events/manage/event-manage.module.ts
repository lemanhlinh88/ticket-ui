import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AgGridModule } from 'ag-grid-angular';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzCardModule } from 'ng-zorro-antd/card';

import { SharedModule } from '../../shared/shared.module';
import { EventManageComponent } from './event-manage.component';
import { EventStartsCellComponent } from './event-starts-cell.component';

const routes: Routes = [{ path: '', title: 'Quản lý sự kiện', component: EventManageComponent }];

/**
 * Trang quản lý sự kiện bằng ag-grid. Tách thành module lazy-load riêng (không nằm trong EventsModule)
 * để chunk ag-grid (rất nặng) chỉ tải khi mở /events/manage, không làm chậm trang danh sách sự kiện.
 */
@NgModule({
  declarations: [EventManageComponent, EventStartsCellComponent],
  imports: [SharedModule, AgGridModule, NzAlertModule, NzCardModule, RouterModule.forChild(routes)]
})
export class EventManageModule { }