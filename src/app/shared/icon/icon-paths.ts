/**
 * Nét vẽ SVG (khung 24x24, chỉ vẽ viền) cho từng icon.
 * Chưa cài thư viện icon: tới F7, ng-zorro có sẵn bộ icon riêng thì thay.
 */
export const ICON_PATHS = {
  menu: ['M4 6h16', 'M4 12h16', 'M4 18h16'],
  dashboard: ['M4 4h6v8H4z', 'M14 4h6v4h-6z', 'M14 12h6v8h-6z', 'M4 16h6v4H4z'],
  ticket: ['M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z', 'M14 7v10'],
  calendar: ['M4 6h16v14H4z', 'M4 10h16', 'M8 3v4', 'M16 3v4'],
  'map-pin': ['M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z', 'M9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0'],
  cart: ['M3 4h2l2.4 11h11l2-8H6.2', 'M9 20h.01', 'M18 20h.01'],
  clipboard: ['M8 4h8v3H8z', 'M6 5H5v15h14V5h-1', 'M9 12h6', 'M9 16h4'],
  'check-circle': ['M12 21a9 9 0 1 1 0-18a9 9 0 0 1 0 18z', 'M8 12l3 3l5-6'],
  users: ['M9 11a4 4 0 1 0 0-8a4 4 0 0 0 0 8z', 'M2 21a7 7 0 0 1 14 0', 'M16 3.5a4 4 0 0 1 0 7.5', 'M18 14a6 6 0 0 1 4 7'],
  search: ['M11 18a7 7 0 1 0 0-14a7 7 0 0 0 0 14z', 'M21 21l-5-5'],
  bell: ['M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z', 'M10 21h4'],
  mail: ['M3 5h18v14H3z', 'M3 6l9 7l9-7'],
  'chevron-down': ['M6 9l6 6l6-6'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  layers: ['M12 3l9 5l-9 5l-9-5z', 'M3 13l9 5l9-5'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  trash: ['M4 7h16', 'M10 11v6', 'M14 11v6', 'M6 7l1 13h10l1-13', 'M9 7V4h6v3']
} as const;

export type IconName = keyof typeof ICON_PATHS;
