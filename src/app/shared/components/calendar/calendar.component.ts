import { ChangeDetectionStrategy, Component, computed, effect, input, output, signal } from '@angular/core';

import { CalendarDate } from '@core/models/calendar.model';
import { SVG } from '@core/consts/SVGs';
import { FilterRange } from '@core/models/filterRange.model';
import { CALENDAR_FAST_RANGE } from '@core/consts/calendar';
import { getSelectedRangeDisplay } from '@core/utils/getSelectedRangeDisplay';
import { getDateRange } from '@core/utils/getDateRange';
import { getSelectedDate } from '@core/utils/getSelectedDate';

import { ButtonComponent } from '../button/button.component';
import { BUTTON_STYLES } from '../button/button.consts';
import { CalendarTemplateComponent } from './calendar-template/calendar-template.component';
import { CalendarSwitchMonthComponent } from './calendar-swich-month/calendar-switch-month.component';

@Component({
  selector: 'mdcr-calendar',
  imports: [ButtonComponent, CalendarTemplateComponent, CalendarSwitchMonthComponent],
  templateUrl: './calendar.component.html',
  styleUrl: './calendar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarComponent {
  public readonly isOpened = input<boolean>();
  public readonly clearTrigger = input<boolean>(false);

  public readonly rangeSelected = output<FilterRange>();
  public readonly cleared = output<void>();

  public readonly startDate = signal<Date | undefined>(undefined);
  public readonly endDate = signal<Date | undefined>(undefined);
  public readonly year = signal<number>(new Date().getFullYear());
  public readonly month = signal<number>(new Date().getMonth());
  public readonly selectedFastRange = signal<string>('');

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly CALENDAR_FAST_RANGE = CALENDAR_FAST_RANGE;
  public readonly SVG = SVG;

  public readonly selectedRangeDisplay = computed(() =>
    getSelectedRangeDisplay({ startDate: this.startDate(), endDate: this.endDate() }),
  );

  public readonly hasSelectedDates = computed(() => Boolean(this.selectedRangeDisplay()));

  constructor() {
    effect(() => {
      if (this.clearTrigger()) this.clearRange();
    });
  }

  public selectRange(item: string): void {
    this.selectedFastRange.set(item);
    const range = getDateRange(item);

    this.startDate.set(range.startDate);
    this.endDate.set(range.endDate);
  }

  public selectDate(item: CalendarDate): void {
    if (this.selectedFastRange()) {
      this.clearRange();
    }
    const date = new Date(item.year, item.month, item.day);
    const newRange = getSelectedDate(date, { startDate: this.startDate(), endDate: this.endDate() });
    this.startDate.set(newRange.startDate);
    this.endDate.set(newRange.endDate);
  }

  public applyRange(): void {
    const label = this.selectedFastRange() || this.selectedRangeDisplay() || '';
    this.rangeSelected.emit({
      label: label,
      hasDates: Boolean(label),
      startDate: this.startDate(),
      endDate: this.endDate(),
    });
  }

  public clearRange(): void {
    this.startDate.set(undefined);
    this.endDate.set(undefined);
    this.selectedFastRange.set('');
    this.rangeSelected.emit({
      label: '',
      hasDates: false,
      startDate: this.startDate(),
      endDate: this.endDate(),
    });
    this.cleared.emit();
  }

  public onMonthChange(value: number): void {
    this.month.set(value);
  }

  public onYearChange(value: number): void {
    this.year.set(value);
  }
}
