import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { ComingSoonComponent } from './coming-soon/coming-soon.component';
import { IconComponent } from './icon/icon.component';
import { ButtonComponent } from './ui/button/button.component';
import { CardComponent } from './ui/card/card.component';
import { InputComponent } from './ui/input/input.component';
import { ModalComponent } from './ui/modal/modal.component';
import { UserAvatarComponent } from './user-avatar/user-avatar.component';

const SHARED_COMPONENTS = [
  IconComponent,
  UserAvatarComponent,
  ButtonComponent,
  InputComponent,
  CardComponent,
  ModalComponent,
  ComingSoonComponent
];

/**
 * Bộ component giao diện dùng chung. Module nào cần thì import SharedModule.
 * Giao diện của chúng đọc từ src/styles/tokens.less, nên sửa một chỗ là đổi khắp app.
 */
@NgModule({
  declarations: SHARED_COMPONENTS,
  imports: [CommonModule],
  exports: SHARED_COMPONENTS
})
export class SharedModule { }
