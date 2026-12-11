import { DelonMockModule } from '@delon/mock';
import { ALAIN_CONFIG } from '@delon/util/config';

import { MOCK_DATA } from '../../_mock';
import { Environment } from './environment.model';

/** Độ trễ giả (ms) để thấy được trạng thái "Đang tải…" như khi gọi qua mạng. */
const MOCK_DELAY_MS = 600;

/**
 * `npm run start:mock`: API nào có trong _mock thì _mock trả lời (không gửi ra mạng).
 * API chưa mock thì request đi tiếp qua proxy sang ticket-api cổng 5180; lúc đó mới cần chạy backend.
 */
export const environment: Environment = {
  production: false,
  imports: [DelonMockModule.forRoot({ data: MOCK_DATA })],
  providers: [{ provide: ALAIN_CONFIG, useValue: { mock: { delay: MOCK_DELAY_MS, log: true } } }]
};
