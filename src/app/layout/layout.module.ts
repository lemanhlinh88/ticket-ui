import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { CartModule } from '../cart/cart.module';
import { SharedModule } from '../shared/shared.module';
import { HeaderComponent } from './header/header.component';
import { LayoutComponent } from './layout.component';
import { SidebarComponent } from './sidebar/sidebar.component';

/** Khung trang quản trị. Bên ngoài chỉ cần LayoutComponent; Sidebar và Header là chi tiết bên trong. */
@NgModule({
  declarations: [LayoutComponent, SidebarComponent, HeaderComponent],
  imports: [CommonModule, RouterModule, SharedModule, CartModule],
  exports: [LayoutComponent]
})
export class LayoutModule { }
