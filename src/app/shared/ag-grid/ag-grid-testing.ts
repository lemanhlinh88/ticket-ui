/**
 * ag-grid vẽ dòng bất đồng bộ (sau khi đo kích thước, sau khi datasource trả về), nên spec phải chờ.
 * Gọi lại `check` mỗi 20 ms cho tới khi đúng hoặc hết `timeoutMs`; hết giờ thì để `expect` ở spec báo lỗi cụ thể.
 */
export async function waitUntil(check: () => boolean, timeoutMs = 3000): Promise<void> {
  const intervalMs = 20;
  for (let waited = 0; waited < timeoutMs && !check(); waited += intervalMs) {
    await new Promise(resolve => setTimeout(resolve, intervalMs));
  }
}