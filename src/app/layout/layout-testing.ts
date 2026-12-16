import { OverlayContainer } from '@angular/cdk/overlay';
import { TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { DelonACLModule } from '@delon/acl';
import { AlainThemeModule } from '@delon/theme';

import { StartupService } from '../core/startup/startup.service';
import { LayoutModule } from './layout.module';

/**
 * Cấu hình TestBed chung cho các spec của layout: LayoutModule cùng các provider gốc
 * mà AppModule thường cung cấp (AlainThemeModule.forRoot, DelonACLModule.forRoot, Router).
 * Gọi StartupService.load() để có sẵn người dùng và menu như khi app chạy thật.
 */
export async function setUpLayoutTestBed(): Promise<HTMLElement> {
  await TestBed.configureTestingModule({
    imports: [
      NoopAnimationsModule,
      RouterTestingModule,
      AlainThemeModule.forRoot(),
      DelonACLModule.forRoot(),
      LayoutModule
    ]
  }).compileComponents();
  TestBed.inject(StartupService).load().subscribe();
  return TestBed.inject(OverlayContainer).getContainerElement();
}
