import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { CalendarDate } from '@core/models/calendar.model';
import { getSelectionClass } from '@core/utils/getSelectionClass';

const DEFAULT_CALENDAR_DATE = {
  day: 0,
  month: 0,
  year: 0,
  currentMonth: true,
};

@Component({
  selector: 'mdcr-calendar-cell',
  templateUrl: './calendar-cell.component.html',
  styleUrl: './calendar-cell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarCellComponent {
  public readonly day = input<string>();
  public readonly date = input<CalendarDate>(DEFAULT_CALENDAR_DATE);

  public readonly startDate = input<Date>();
  public readonly endDate = input<Date>();

  public readonly dateSelected = output<CalendarDate>();

  public readonly selectionClass = computed(() =>
    getSelectionClass(this.date(), { startDate: this.startDate(), endDate: this.endDate() }),
  );

  public emitSelect(): void {
    if (this.date()) {
      this.dateSelected.emit(this.date());
    }
  }
}
