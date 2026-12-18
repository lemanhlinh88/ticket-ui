import { toEventPageQuery } from './event-grid-query';

type Input = Parameters<typeof toEventPageQuery>[0];

function rows(overrides: Partial<Input> = {}): Input {
  return { startRow: 0, endRow: 5, sortModel: [], filterModel: {}, ...overrides };
}

describe('toEventPageQuery', () => {
  it('should turn the row range into skip and take', () => {
    const query = toEventPageQuery(rows({ startRow: 10, endRow: 15 }));

    expect(query.skip).toBe(10);
    expect(query.take).toBe(5);
  });

  it('should not set sort or filter fields when the grid has none', () => {
    const query = toEventPageQuery(rows());

    expect(query).toEqual({ skip: 0, take: 5 });
  });

  it('should pass the first sort column and its direction', () => {
    const query = toEventPageQuery(rows({ sortModel: [{ colId: 'price', sort: 'desc' }] }));

    expect(query.sortBy).toBe('price');
    expect(query.descending).toBeTrue();
  });

  it('should sort ascending when the grid says asc', () => {
    const query = toEventPageQuery(rows({ sortModel: [{ colId: 'name', sort: 'asc' }] }));

    expect(query.sortBy).toBe('name');
    expect(query.descending).toBeFalse();
  });

  it('should ignore a sort column the API does not know', () => {
    const query = toEventPageQuery(rows({ sortModel: [{ colId: 'id; drop table', sort: 'asc' }] }));

    expect(query.sortBy).toBeUndefined();
  });

  it('should pass trimmed text filters for name and venue', () => {
    const query = toEventPageQuery(
      rows({
        filterModel: {
          name: { filterType: 'text', type: 'contains', filter: '  hội thảo ' },
          venue: { filterType: 'text', type: 'contains', filter: 'Hà Nội' }
        }
      })
    );

    expect(query.name).toBe('hội thảo');
    expect(query.venue).toBe('Hà Nội');
  });

  it('should skip a text filter that is only spaces', () => {
    const query = toEventPageQuery(rows({ filterModel: { name: { filterType: 'text', type: 'contains', filter: '   ' } } }));

    expect(query.name).toBeUndefined();
  });

  it('should treat a price "equals" filter as the same value for from and to', () => {
    const query = toEventPageQuery(rows({ filterModel: { price: { filterType: 'number', type: 'equals', filter: 0 } } }));

    expect(query.priceFrom).toBe(0);
    expect(query.priceTo).toBe(0);
  });

  it('should map greaterThanOrEqual and lessThanOrEqual to one side of the price range', () => {
    const atLeast = toEventPageQuery(rows({ filterModel: { price: { filterType: 'number', type: 'greaterThanOrEqual', filter: 300000 } } }));
    const atMost = toEventPageQuery(rows({ filterModel: { price: { filterType: 'number', type: 'lessThanOrEqual', filter: 500000 } } }));

    expect(atLeast.priceFrom).toBe(300000);
    expect(atLeast.priceTo).toBeUndefined();
    expect(atMost.priceTo).toBe(500000);
    expect(atMost.priceFrom).toBeUndefined();
  });

  it('should map an inRange price filter to both ends', () => {
    const query = toEventPageQuery(rows({ filterModel: { price: { filterType: 'number', type: 'inRange', filter: 200000, filterTo: 500000 } } }));

    expect(query.priceFrom).toBe(200000);
    expect(query.priceTo).toBe(500000);
  });

  it('should turn a date "equals" filter into the whole day', () => {
    const query = toEventPageQuery(rows({ filterModel: { startsAt: { filterType: 'date', type: 'equals', dateFrom: '2027-01-15 00:00:00' } } }));

    expect(query.startsFrom).toBe('2027-01-15T00:00:00');
    expect(query.startsBefore).toBe('2027-01-16T00:00:00');
  });

  it('should start "greaterThan" a date from the next day', () => {
    const query = toEventPageQuery(rows({ filterModel: { startsAt: { filterType: 'date', type: 'greaterThan', dateFrom: '2027-01-15 00:00:00' } } }));

    expect(query.startsFrom).toBe('2027-01-16T00:00:00');
    expect(query.startsBefore).toBeUndefined();
  });

  it('should end "lessThan" a date before that day', () => {
    const query = toEventPageQuery(rows({ filterModel: { startsAt: { filterType: 'date', type: 'lessThan', dateFrom: '2027-01-15 00:00:00' } } }));

    expect(query.startsBefore).toBe('2027-01-15T00:00:00');
    expect(query.startsFrom).toBeUndefined();
  });

  it('should include the last day of a date range', () => {
    const query = toEventPageQuery(
      rows({ filterModel: { startsAt: { filterType: 'date', type: 'inRange', dateFrom: '2027-01-01 00:00:00', dateTo: '2027-01-31 00:00:00' } } })
    );

    expect(query.startsFrom).toBe('2027-01-01T00:00:00');
    expect(query.startsBefore).toBe('2027-02-01T00:00:00');
  });

  it('should ignore a date filter without a date', () => {
    const query = toEventPageQuery(rows({ filterModel: { startsAt: { filterType: 'date', type: 'equals', dateFrom: null } } }));

    expect(query.startsFrom).toBeUndefined();
  });
});