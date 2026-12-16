import { registerLocaleData } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import localeVi from '@angular/common/locales/vi';
import { LOCALE_ID, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TitleStrategy } from '@angular/router';
import { DelonACLModule } from '@delon/acl';
import { AlainThemeModule, DELON_LOCALE, en_US as delonEnUS } from '@delon/theme';
import { ALAIN_CONFIG } from '@delon/util/config';

import { environment } from '../environments/environment';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AlainTitleStrategy } from './core/alain-title.strategy';
import { provideStartup } from './core/startup/startup.service';
import { GLOBAL_ALAIN_CONFIG } from './global-config';
import { LayoutModule } from './layout/layout.module';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { UiKitComponent } from './pages/ui-kit/ui-kit.component';
import { SharedModule } from './shared/shared.module';

// Nạp quy tắc định dạng tiếng Việt cho pipe date, currency: "800.000 ₫", "thứ Sáu, 15/01/2027".
registerLocaleData(localeVi);

@NgModule({
  declarations: [
    AppComponent,
    NotFoundComponent,
    UiKitComponent
  ],
  imports: [
    BrowserModule,
    // ng-zorro cần animation cho modal, thông báo lỗi của form, lịch chọn ngày…
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    // @delon/theme: MenuService, SettingsService, TitleService, _HttpClient… (forRoot chỉ gọi ở AppModule).
    AlainThemeModule.forRoot(),
    // @delon/acl: menu của layout-default hỏi ACLService trước khi hiện mỗi mục (dùng thật từ F14).
    DelonACLModule.forRoot(),
    AppRoutingModule,
    LayoutModule,
    SharedModule,
    // Chạy `npm run start:mock` thì có thêm DelonMockModule; các cách chạy khác là mảng rỗng.
    ...environment.imports
  ],
  providers: [
    { provide: LOCALE_ID, useValue: 'vi' },
    // Cấu hình chung của @delon, gộp thêm phần riêng của môi trường (ví dụ `mock`).
    { provide: ALAIN_CONFIG, useValue: { ...GLOBAL_ALAIN_CONFIG, ...environment.alain } },
    // @delon chưa có bản tiếng Việt; dùng tiếng Anh cho vài chữ có sẵn của nó (chữ trên giao diện đều tự đặt).
    { provide: DELON_LOCALE, useValue: delonEnUS },
    // Tiêu đề tab trình duyệt: "Danh sách sự kiện · TicketHub".
    { provide: TitleStrategy, useClass: AlainTitleStrategy },
    // Nạp app, người dùng, menu vào @delon/theme trước khi app hiện ra.
    provideStartup(),
    ...environment.providers
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
