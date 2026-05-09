import { CalendarDate } from '@core/models/calendar.model';

export function getDaysInMonth(year: number, month: number): CalendarDate[] {
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const result: CalendarDate[] = [];

  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;

  for (let i = firstDayOfMonth; i > 0; i--) {
    result.push({
      day: daysInPrevMonth - i + 1,
      month: prevMonth,
      year: prevYear,
      currentMonth: false,
    });
  }

  for (let i = 1; i <= daysInCurrentMonth; i++) {
    result.push({
      day: i,
      month,
      year,
      currentMonth: true,
    });
  }

  const nextMonth = month === 11 ? 0 : month + 1;
  const nextYear = month === 11 ? year + 1 : year;
  const offsetEnd = result.length % 7 === 0 ? 0 : 7 - (result.length % 7);

  for (let i = 1; i <= offsetEnd; i++) {
    result.push({
      day: i,
      month: nextMonth,
      year: nextYear,
      currentMonth: false,
    });
  }

  return result;
}
