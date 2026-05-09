import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

import { SVG } from '@core/consts/SVGs';
import { FilterRange } from '@core/models/filterRange.model';

import { CalendarComponent } from '../calendar/calendar.component';
import { DropdownComponent } from '../dropdown/dropdown.component';

@Component({
  selector: 'mdcr-filter',
  imports: [CalendarComponent, DropdownComponent],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilterComponent {
  public readonly isCalendarFilter = input<boolean>(true);

  public readonly isOpened = signal(false);
  public readonly hasDates = signal(false);
  public readonly selectedRangeLabel = signal<string>('');
  public readonly isClearTriggered = signal(false);

  public readonly SVG = SVG;

  public toggleCalendar(): void {
    if (!this.hasDates()) {
      this.isOpened.update((value) => !value);
    }
  }

  public onRangeSelected(event: FilterRange): void {
    this.selectedRangeLabel.set(event.label);
    this.hasDates.set(event.hasDates);
    if (this.hasDates()) {
      this.isOpened.set(false);
    }
  }

  public changeClearTrigger(): void {
    this.isClearTriggered.update((value) => !value);
  }
}
