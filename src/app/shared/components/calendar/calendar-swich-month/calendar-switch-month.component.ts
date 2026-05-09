import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { MONTHS } from '@core/consts/calendar';
import { SVG } from '@core/consts/SVGs';

@Component({
  selector: 'mdcr-calendar-switch-month',
  templateUrl: './calendar-switch-month.component.html',
  styleUrl: './calendar-switch-month.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarSwitchMonthComponent {
  public readonly month = input.required<number>();
  public readonly year = input.required<number>();

  public readonly monthChanged = output<number>();
  public readonly yearChanged = output<number>();

  public readonly SVG = SVG;
  public readonly MONTHS = MONTHS;

  public prevMonth(): void {
    if (this.month() < 1) {
      this.emitMonthAndYear(11, this.year() - 1);
    } else {
      this.emitMonthAndYear(this.month() - 1, this.year());
    }
  }

  public nextMonth(): void {
    if (this.month() > 10) {
      this.emitMonthAndYear(0, this.year() + 1);
    } else {
      this.emitMonthAndYear(this.month() + 1, this.year());
    }
  }

  private emitMonthAndYear(month: number, year: number): void {
    this.monthChanged.emit(month);
    this.yearChanged.emit(year);
  }
}
