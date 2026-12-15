import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzResultModule } from 'ng-zorro-antd/result';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzTableModule } from 'ng-zorro-antd/table';

/**
 * Module ng-zorro chỉ trang sự kiện dùng. EventsModule được lazy-load, nên code của các module
 * này (date-picker, form, table… khá nặng) nằm trong chunk riêng, không làm chậm lần mở app đầu tiên.
 */
export const EVENTS_ZORRO_MODULES = [
  NzAlertModule,
  NzCardModule,
  NzDatePickerModule,
  NzDescriptionsModule,
  NzFormModule,
  NzInputModule,
  NzInputNumberModule,
  NzRadioModule,
  NzResultModule,
  NzSpinModule,
  NzTableModule
];
