import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LayoutDefaultModule } from '@delon/theme/layout-default';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzInputModule } from 'ng-zorro-antd/input';

import { CartModule } from '../cart/cart.module';
import { SharedModule } from '../shared/shared.module';
import { LayoutBasicComponent } from './basic/layout-basic.component';
import { HeaderCartComponent } from './widgets/header-cart.component';
import { HeaderFullscreenComponent } from './widgets/header-fullscreen.component';
import { HeaderUserComponent } from './widgets/header-user.component';

/**
 * Khung trang quản trị (giống thư mục layout/ của ng-alain).
 * - basic/: khung chính, bọc layout-default của @delon/theme.
 * - widgets/: các ô nhỏ trên header (giỏ vé, toàn màn hình, người dùng).
 */
@NgModule({
  declarations: [LayoutBasicComponent, HeaderCartComponent, HeaderFullscreenComponent, HeaderUserComponent],
  imports: [
    CommonModule,
    RouterModule,
    SharedModule,
    CartModule,
    LayoutDefaultModule,
    NzAvatarModule,
    NzBadgeModule,
    NzDropDownModule,
    NzInputModule
  ],
  exports: [LayoutBasicComponent]
})
export class LayoutModule { }
