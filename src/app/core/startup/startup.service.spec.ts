import { TestBed } from '@angular/core/testing';
import { ACLService, DelonACLModule } from '@delon/acl';
import { AlainThemeModule, MenuService, SettingsService, TitleService } from '@delon/theme';

import { APP_NAME, DEMO_USER, StartupService } from './startup.service';

describe('StartupService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [AlainThemeModule.forRoot(), DelonACLModule.forRoot()] });
    TestBed.inject(StartupService).load().subscribe();
  });

  it('should load the app name and the signed-in user into SettingsService', () => {
    const settings = TestBed.inject(SettingsService);

    expect(settings.app.name).toBe(APP_NAME);
    expect(settings.user['name']).toBe(DEMO_USER.name);
  });

  it('should load the main menu with three groups', () => {
    const menus = TestBed.inject(MenuService).menus;

    expect(menus.map(group => group.text)).toEqual(['Tổng quan', 'Quản lý', 'Hệ thống']);
    expect(menus.every(group => group.group)).toBeTrue();
  });

  it('should turn "anticon-…" icons into ng-zorro icons', () => {
    const dashboard = TestBed.inject(MenuService).menus[0].children![0];

    expect(dashboard.icon).toEqual(jasmine.objectContaining({ type: 'icon', value: 'dashboard' }));
  });

  it('should allow everything until permissions arrive', () => {
    expect(TestBed.inject(ACLService).can('admin')).toBeTrue();
  });

  it('should add the app name after every page title', () => {
    TestBed.inject(TitleService).setTitle('Danh sách sự kiện');

    expect(document.title).toBe('Danh sách sự kiện · TicketHub');
  });
});
