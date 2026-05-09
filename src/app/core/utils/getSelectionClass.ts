import { CalendarDate } from '@core/models/calendar.model';
import { DateRange } from '@core/models/filterRange.model';

export function getSelectionClass(date: CalendarDate, dateRange: DateRange): string | void {
  const normalizedDate = new Date(date.year, date.month, date.day);
  const { startDate, endDate } = dateRange;

  if (startDate && !endDate && startDate.getTime() === normalizedDate.getTime()) {
    return 'single-selected';
  }

  if (!normalizedDate || !startDate || !endDate) return;

  if (startDate.getTime() !== endDate.getTime() && startDate.getTime() === normalizedDate.getTime()) {
    return 'range-start-date';
  }

  if (startDate.getTime() !== endDate.getTime() && endDate.getTime() === normalizedDate.getTime()) {
    return 'range-end-date';
  }

  if (normalizedDate > startDate && normalizedDate < endDate) {
    return 'in-range';
  }

  return;
}
