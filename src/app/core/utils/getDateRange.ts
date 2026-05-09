import { DateRanges } from '@core/consts/dateRanges';
import { DateRange } from '@core/models/filterRange.model';

export function getDateRange(item: string): DateRange {
  const today = new Date();
  let startDate: Date | undefined = undefined;
  let endDate: Date | undefined = undefined;

  switch (item) {
    case DateRanges.Today:
      startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      break;

    case DateRanges.Yesterday:
      startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
      break;

    case DateRanges.Last7Days:
      endDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6);
      break;

    case DateRanges.Last30Days:
      endDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 29);
      break;

    case DateRanges.ThisWeek: {
      const day = today.getDay();
      startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - day);
      endDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 6 - day);
      break;
    }

    case DateRanges.LastWeek: {
      const day = today.getDay();
      startDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - day - 7);
      endDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - day - 1);
      break;
    }

    case DateRanges.ThisMonth:
      startDate = new Date(today.getFullYear(), today.getMonth(), 1);
      endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
      break;

    case DateRanges.ThisQuarter: {
      const currentMonthQ = Math.floor(today.getMonth() / 3);
      const prevtMonthQ = Math.floor(today.getMonth() / 3);
      const q = currentMonthQ !== prevtMonthQ ? prevtMonthQ : currentMonthQ;
      const startMonth = q * 3;
      startDate = new Date(today.getFullYear(), startMonth, 1);
      endDate = new Date(today.getFullYear(), startMonth + 3, 0);
      break;
    }

    case DateRanges.LastQuarter: {
      const currentMonthQ = Math.floor(today.getMonth() / 3);
      const prevtMonthQ = Math.floor(today.getMonth() / 3);
      const q = currentMonthQ !== prevtMonthQ ? prevtMonthQ : currentMonthQ;
      const lastQ = q === 0 ? 3 : q - 1;
      const startMonth = lastQ * 3;
      startDate = new Date(today.getFullYear(), startMonth, 1);
      endDate = new Date(today.getFullYear(), startMonth + 3, 0);
      break;
    }

    case DateRanges.ThisYear: {
      startDate = new Date(today.getFullYear(), 0, 1);
      endDate = new Date(today.getFullYear(), 11, 31);
      break;
    }

    case DateRanges.LastYear: {
      const y = today.getFullYear() - 1;
      startDate = new Date(y, 0, 1);
      endDate = new Date(y, 11, 31);
      break;
    }
  }
  return { startDate, endDate };
}
