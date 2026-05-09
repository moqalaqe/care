import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { MONTHS, WEEK_DAYS } from '@core/consts/calendar';
import { SVG } from '@core/consts/SVGs';
import { CalendarDate } from '@core/models/calendar.model';
import { getDaysInMonth } from '@core/utils/getDaysInMonth';

import { CalendarCellComponent } from '../calendar-cell/calendar-cell.component';

@Component({
  selector: 'mdcr-calendar-template',
  imports: [CalendarCellComponent],
  templateUrl: './calendar-template.component.html',
  styleUrl: './calendar-template.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarTemplateComponent {
  public readonly month = input.required<number>();
  public readonly year = input.required<number>();

  public readonly startDate = input<Date>();
  public readonly endDate = input<Date>();
  public readonly dateSelected = output<CalendarDate>();

  public readonly days = computed(() => getDaysInMonth(this.year(), this.month()));

  public readonly WEEK_DAYS = WEEK_DAYS;
  public readonly MONTHS = MONTHS;
  public readonly SVG = SVG;

  public onCellSelect(item: CalendarDate): void {
    this.dateSelected.emit(item);
  }
}
