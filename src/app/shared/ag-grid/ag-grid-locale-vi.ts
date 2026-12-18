/**
 * Chữ tiếng Việt cho ag-grid (thanh phân trang, bộ lọc, menu cột, pivot…). Khóa nào không có ở đây
 * thì ag-grid dùng tiếng Anh. Danh sách đầy đủ khóa: tài liệu "Localisation" của ag-grid.
 */
export const AG_GRID_LOCALE_VI: Record<string, string> = {
  // Phân trang
  page: 'Trang',
  more: 'Thêm',
  to: 'đến',
  of: 'trên',
  next: 'Trang sau',
  last: 'Trang cuối',
  first: 'Trang đầu',
  previous: 'Trang trước',
  loadingOoo: 'Đang tải…',
  noRowsToShow: 'Không có dữ liệu',

  // Bộ lọc
  filterOoo: 'Lọc…',
  searchOoo: 'Tìm…',
  applyFilter: 'Áp dụng',
  resetFilter: 'Đặt lại',
  clearFilter: 'Xóa lọc',
  equals: 'Bằng',
  notEqual: 'Khác',
  lessThan: 'Nhỏ hơn',
  greaterThan: 'Lớn hơn',
  lessThanOrEqual: 'Nhỏ hơn hoặc bằng',
  greaterThanOrEqual: 'Lớn hơn hoặc bằng',
  inRange: 'Trong khoảng',
  contains: 'Chứa',
  notContains: 'Không chứa',
  startsWith: 'Bắt đầu bằng',
  endsWith: 'Kết thúc bằng',
  blank: 'Trống',
  notBlank: 'Không trống',
  andCondition: 'VÀ',
  orCondition: 'HOẶC',
  dateFormatOoo: 'dd/mm/yyyy',

  // Menu cột, nhóm, pivot
  columns: 'Cột',
  filters: 'Bộ lọc',
  pivotMode: 'Chế độ pivot',
  groups: 'Nhóm theo',
  rowGroupColumnsEmptyMessage: 'Kéo cột vào đây để nhóm',
  values: 'Giá trị',
  valueColumnsEmptyMessage: 'Kéo cột vào đây để tính tổng',
  pivots: 'Cột pivot',
  pivotColumnsEmptyMessage: 'Kéo cột vào đây để làm cột pivot',
  group: 'Nhóm',
  totalAndFilteredRows: 'Dòng',
  selectAll: '(Chọn tất cả)',

  // Hàm tính
  sum: 'Tổng',
  min: 'Nhỏ nhất',
  max: 'Lớn nhất',
  count: 'Số dòng',
  avg: 'Trung bình',
  pinColumn: 'Ghim cột',
  autosizeThiscolumn: 'Co vừa nội dung cột này',
  autosizeAllColumns: 'Co vừa nội dung mọi cột',
  resetColumns: 'Đặt lại cột'
};