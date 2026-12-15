import { registerLocaleData } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import localeVi from '@angular/common/locales/vi';
import { LOCALE_ID, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { environment } from '../environments/environment';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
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
    AppRoutingModule,
    LayoutModule,
    SharedModule,
    // Chạy `npm run start:mock` thì có thêm DelonMockModule; các cách chạy khác là mảng rỗng.
    ...environment.imports
  ],
  providers: [
    { provide: LOCALE_ID, useValue: 'vi' },
    ...environment.providers
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
