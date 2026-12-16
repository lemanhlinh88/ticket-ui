import { Injectable, inject } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TitleService } from '@delon/theme';

/**
 * Angular tự đặt tiêu đề tab theo `title` của route; TitleService của delon cũng đặt tiêu đề (theo menu).
 * Hai bên cùng làm thì ghi đè nhau. Lớp này gộp lại: Angular tính ra title của route, rồi giao cho
 * TitleService ghép thêm hậu tố " · TicketHub". Route không có `title` thì TitleService tự lấy tên từ menu.
 */
@Injectable()
export class AlainTitleStrategy extends TitleStrategy {
  private readonly titleService = inject(TitleService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.titleService.setTitle(this.buildTitle(snapshot));
  }
}
