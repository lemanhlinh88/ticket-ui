import { ModuleWithProviders, Provider, Type } from '@angular/core';

/** Những gì khác nhau giữa các cách chạy app (production, development, mock). */
export interface Environment {
  production: boolean;
  /** Module chỉ nạp ở cách chạy này, ví dụ DelonMockModule khi chạy mock. */
  imports: Array<Type<object> | ModuleWithProviders<object>>;
  providers: Provider[];
}
