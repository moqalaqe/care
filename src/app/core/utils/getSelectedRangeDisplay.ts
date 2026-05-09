import { DateRange } from '@core/models/filterRange.model';

export function getSelectedRangeDisplay(dateRange: DateRange): string | undefined {
  const { startDate, endDate } = dateRange;
  if (startDate && endDate) return `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`;
  if (startDate) return `${startDate.toLocaleDateString()}`;
  return undefined;
}
