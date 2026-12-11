import { registerLocaleData } from '@angular/common';
import localeVi from '@angular/common/locales/vi';
import { LOCALE_ID, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { EventCardComponent } from './events/event-card/event-card.component';
import { EventListComponent } from './events/event-list/event-list.component';
import { LayoutModule } from './layout/layout.module';
import { ComingSoonComponent } from './pages/coming-soon/coming-soon.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { UiKitComponent } from './pages/ui-kit/ui-kit.component';
import { SharedModule } from './shared/shared.module';

// Nạp quy tắc định dạng tiếng Việt cho pipe date, currency: "800.000 ₫", "thứ Sáu, 15/01/2027".
registerLocaleData(localeVi);

@NgModule({
  declarations: [
    AppComponent,
    EventCardComponent,
    EventListComponent,
    ComingSoonComponent,
    NotFoundComponent,
    UiKitComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    LayoutModule,
    SharedModule
  ],
  providers: [
    { provide: LOCALE_ID, useValue: 'vi' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
