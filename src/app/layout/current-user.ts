/** Người dùng đang đăng nhập. Tạm viết cứng; tới F13 sẽ lấy từ token đăng nhập. */
export interface CurrentUser {
  name: string;
  role: string;
}

export const DEMO_USER: CurrentUser = {
  name: 'Nguyễn Văn An',
  role: 'Ban tổ chức'
};
