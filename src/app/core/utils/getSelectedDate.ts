import { DateRange } from '@core/models/filterRange.model';

export function getSelectedDate(selected: Date, dateRange: DateRange): DateRange {
  const { startDate, endDate } = dateRange;

  if (startDate && !endDate && startDate.getTime() === selected.getTime()) return { startDate, endDate };

  if (!startDate) return { startDate: selected, endDate: undefined };

  if (selected < startDate && !endDate) return { startDate: selected, endDate: startDate };

  if (!endDate) return { startDate, endDate: selected };

  return { startDate: selected, endDate: undefined };
}
