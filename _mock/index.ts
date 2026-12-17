import { createEventsMock } from './_events';
import { createOrdersMock } from './_orders';

export { SIMULATE_SERVER_ERROR_KEYWORD, createEventsMock } from './_events';
export { createOrdersMock } from './_orders';

/** Mọi API giả lập, gom theo nhóm. Thêm API mới: tạo file _mock/_ten.ts rồi thêm một dòng ở đây. */
export const MOCK_DATA = {
  events: createEventsMock(),
  orders: createOrdersMock()
};
