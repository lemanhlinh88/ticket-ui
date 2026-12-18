import { IGetRowsParams } from 'ag-grid-community';
import dayjs from 'dayjs';

import { EventPageQuery, EventSortField } from '../event-page.model';

/** Cột được phép sắp xếp. Tên cột lạ (từ bộ lọc hay sortModel) bị bỏ qua, không gửi lên server. */
const SORTABLE_COLUMNS: readonly EventSortField[] = ['name', 'startsAt', 'venue', 'price'];

const ISO_LOCAL_FORMAT = 'YYYY-MM-DDTHH:mm:ss';

/** Hình dạng bộ lọc của ag-grid cho từng cột. Chỉ khai báo phần dùng tới. */
interface TextFilterModel {
  filter?: string;
}

interface NumberFilterModel {
  type?: string;
  filter?: number;
  filterTo?: number;
}

interface DateFilterModel {
  type?: string;
  dateFrom?: string | null;
  dateTo?: string | null;
}

type GetRowsInput = Pick<IGetRowsParams, 'startRow' | 'endRow' | 'sortModel' | 'filterModel'>;

function toText(model: TextFilterModel | undefined): string | undefined {
  const text = model?.filter?.trim();
  return text ? text : undefined;
}

/**
 * Bộ lọc số của cột giá. Cột chỉ bật bốn kiểu: equals, greaterThanOrEqual, lessThanOrEqual, inRange,
 * nên mỗi kiểu ứng với đúng cách hiểu "từ … đến …" của API (đều gồm cả đầu mút).
 */
function toPriceRange(model: NumberFilterModel | undefined): Pick<EventPageQuery, 'priceFrom' | 'priceTo'> {
  if (model?.filter === undefined || model.filter === null) {
    return {};
  }
  switch (model.type) {
    case 'equals':
      return { priceFrom: model.filter, priceTo: model.filter };
    case 'greaterThanOrEqual':
      return { priceFrom: model.filter };
    case 'lessThanOrEqual':
      return { priceTo: model.filter };
    case 'inRange':
      return { priceFrom: model.filter, priceTo: model.filterTo ?? undefined };
    default:
      return {};
  }
}

/**
 * Bộ lọc ngày của cột giờ bắt đầu. ag-grid gửi ngày (không có giờ) nên đổi thành khoảng giờ:
 * `equals` = trong ngày đó, `greaterThan` = từ ngày hôm sau, `lessThan` = trước ngày đó, `inRange` = gồm cả ngày cuối.
 */
function toStartsRange(model: DateFilterModel | undefined): Pick<EventPageQuery, 'startsFrom' | 'startsBefore'> {
  const from = model?.dateFrom ? dayjs(model.dateFrom).startOf('day') : null;
  if (!from?.isValid()) {
    return {};
  }
  switch (model?.type) {
    case 'equals':
      return { startsFrom: from.format(ISO_LOCAL_FORMAT), startsBefore: from.add(1, 'day').format(ISO_LOCAL_FORMAT) };
    case 'greaterThan':
      return { startsFrom: from.add(1, 'day').format(ISO_LOCAL_FORMAT) };
    case 'lessThan':
      return { startsBefore: from.format(ISO_LOCAL_FORMAT) };
    case 'inRange': {
      const to = model.dateTo ? dayjs(model.dateTo).startOf('day') : null;
      return {
        startsFrom: from.format(ISO_LOCAL_FORMAT),
        ...(to?.isValid() ? { startsBefore: to.add(1, 'day').format(ISO_LOCAL_FORMAT) } : {})
      };
    }
    default:
      return {};
  }
}

/**
 * Đổi yêu cầu của ag-grid (infinite row model: dòng nào, sắp xếp cột nào, lọc cột nào)
 * thành câu hỏi gửi API sự kiện. ag-grid chỉ biết dòng thứ mấy tới dòng thứ mấy; việc lọc, sắp xếp và cắt trang
 * do server làm, nên bảng dùng được với hàng triệu dòng mà trình duyệt chỉ giữ một trang.
 */
export function toEventPageQuery(params: GetRowsInput): EventPageQuery {
  const filters = (params.filterModel ?? {}) as Record<string, unknown>;
  const sort = params.sortModel?.find(item => (SORTABLE_COLUMNS as readonly string[]).includes(item.colId));

  const query: EventPageQuery = {
    skip: params.startRow,
    take: params.endRow - params.startRow,
    ...toPriceRange(filters['price'] as NumberFilterModel | undefined),
    ...toStartsRange(filters['startsAt'] as DateFilterModel | undefined)
  };

  const name = toText(filters['name'] as TextFilterModel | undefined);
  const venue = toText(filters['venue'] as TextFilterModel | undefined);
  if (name) {
    query.name = name;
  }
  if (venue) {
    query.venue = venue;
  }
  if (sort) {
    query.sortBy = sort.colId as EventSortField;
    query.descending = sort.sort === 'desc';
  }
  return query;
}