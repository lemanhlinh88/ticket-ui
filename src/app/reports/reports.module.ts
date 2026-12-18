import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { AgGridModule } from 'ag-grid-angular';
// Nạp ag-grid-enterprise (nhóm dòng, pivot, thanh bên cột…). Chỉ cần import một lần, nó tự đăng ký module
// với ag-grid-community. Nằm trong module lazy-load nên chunk enterprise chỉ tải khi mở trang báo cáo.
import 'ag-grid-enterprise';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzRadioModule } from 'ng-zorro-antd/radio';

import { SharedModule } from '../shared/shared.module';
import { RevenueComponent } from './revenue/revenue.component';

const routes: Routes = [{ path: 'revenue', title: 'Doanh thu', component: RevenueComponent }];

/** Các trang báo cáo. Hiện có "Doanh thu" (F11, ag-grid enterprise). */
@NgModule({
  declarations: [RevenueComponent],
  imports: [SharedModule, FormsModule, AgGridModule, NzAlertModule, NzCardModule, NzRadioModule, RouterModule.forChild(routes)]
})
export class ReportsModule { }