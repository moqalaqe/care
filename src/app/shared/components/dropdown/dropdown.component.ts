import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';

import { FILTER_DROPDOWN_OPTIONS } from '@core/consts/filterDropdown';
import { FilterRange } from '@core/models/filterRange.model';
import { getDateRange } from '@core/utils/getDateRange';

@Component({
  selector: 'mdcr-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownComponent {
  public readonly isOpened = input(false);
  public readonly clearTrigger = input<boolean>(false);
  public readonly rangeSelected = output<FilterRange>();
  public readonly cleared = output<void>();

  public readonly FILTER_DROPDOWN_OPTIONS = FILTER_DROPDOWN_OPTIONS;

  constructor() {
    effect(() => {
      if (this.clearTrigger()) this.clearRange();
    });
  }

  public selectRange(option: string): void {
    const range = getDateRange(option);

    this.rangeSelected.emit({
      label: option,
      hasDates: true,
      startDate: range.startDate,
      endDate: range.endDate,
    });
  }

  private clearRange(): void {
    this.rangeSelected.emit({
      label: '',
      hasDates: false,
      startDate: undefined,
      endDate: undefined,
    });
    this.cleared.emit();
  }
}
