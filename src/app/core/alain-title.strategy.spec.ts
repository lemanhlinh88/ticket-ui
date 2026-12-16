import { Component } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router, TitleStrategy } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { AlainThemeModule, TitleService } from '@delon/theme';

import { AlainTitleStrategy } from './alain-title.strategy';

@Component({ template: '' })
class BlankComponent {}

describe('AlainTitleStrategy', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        AlainThemeModule.forRoot(),
        RouterTestingModule.withRoutes([{ path: 'events', title: 'Danh sách sự kiện', component: BlankComponent }])
      ],
      declarations: [BlankComponent],
      providers: [{ provide: TitleStrategy, useClass: AlainTitleStrategy }]
    });
    const titleService = TestBed.inject(TitleService);
    titleService.suffix = 'TicketHub';
    titleService.separator = ' · ';
  });

  it('should pass the route title to TitleService, which adds the app name', fakeAsync(() => {
    TestBed.inject(Router).navigateByUrl('/events');
    tick();

    expect(document.title).toBe('Danh sách sự kiện · TicketHub');
  }));
});
