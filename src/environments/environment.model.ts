import { ModuleWithProviders, Provider, Type } from '@angular/core';
import { AlainConfig } from '@delon/util/config';

/** Những gì khác nhau giữa các cách chạy app (production, development, mock). */
export interface Environment {
  production: boolean;
  /** Module chỉ nạp ở cách chạy này, ví dụ DelonMockModule khi chạy mock. */
  imports: Array<Type<object> | ModuleWithProviders<object>>;
  providers: Provider[];
  /** Cấu hình @delon riêng của cách chạy này; AppModule gộp với GLOBAL_ALAIN_CONFIG. */
  alain?: AlainConfig;
}
