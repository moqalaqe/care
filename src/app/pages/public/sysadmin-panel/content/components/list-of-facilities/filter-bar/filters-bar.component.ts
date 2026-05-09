import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  Injector,
  OnInit,
  output,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';

import { debounceTime } from 'rxjs';

import { SVG } from '@core/consts/SVGs';
import { FilterOptions } from '@core/models/filterOptions.model';

import { FilterDropdownComponent } from './filter-dropdown/filter-dropdown.component';

// Remove after backend will solve 'static facility tpyes' issue
const TYPE_FILTER_OPTIONS = ['All', 'Hospital', 'Clinic', 'ASC'];
const STATUS_FILTER_OPTIONS = ['All', 'Active', 'Inactive'];

@Component({
  selector: 'mdcr-filters-bar',
  imports: [CommonModule, FormsModule, FilterDropdownComponent],
  templateUrl: './filters-bar.component.html',
  styleUrl: './filters-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FiltersBarComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly injector = inject(Injector);

  public readonly SVG = SVG;
  public readonly filters = {
    typeFilterOptions: TYPE_FILTER_OPTIONS,
    statusFilterOptions: STATUS_FILTER_OPTIONS,
  };

  public readonly onFiltersChange = output<FilterOptions>();

  public readonly selectedTypeOptions = signal<string[]>([]);
  public readonly selectedStatusOptions = signal<string[]>([]);

  public readonly typeFilterPlaceholder = signal<string>('Facility type');
  public readonly statusFilterPlaceholder = signal<string>('Status');

  public readonly searchTerm = signal<string>('');

  public readonly isClearAllVisible = signal<boolean>(false);
  public readonly isFiltersClear = signal<boolean>(false);

  public ngOnInit(): void {
    toObservable(this.searchTerm, { injector: this.injector })
      .pipe(debounceTime(300), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.emitFilters());
  }

  public onSearchInputChange(input: string): void {
    this.searchTerm.set(input);
  }

  public handleTypeSelection(optionsArray: string[]): void {
    this.selectedTypeOptions.set(optionsArray);
    this.modifyTypeFilterPlaceholer();
    this.emitFilters();
  }

  public handleStatusSelection(optionsArray: string[]): void {
    this.selectedStatusOptions.set(optionsArray);
    this.modifyStatusFilterPlaceholer();
    this.emitFilters();
  }

  public handleClearFilters(): void {
    this.isFiltersClear.set(true);
    this.isClearAllVisible.set(false);
    this.searchTerm.set('');
  }

  private modifyTypeFilterPlaceholer(): void {
    this.updatePlaceholder(this.selectedTypeOptions(), this.typeFilterPlaceholder, 'Facility type');
  }

  private modifyStatusFilterPlaceholer(): void {
    this.updatePlaceholder(this.selectedStatusOptions(), this.statusFilterPlaceholder, 'Status');
  }

  private updatePlaceholder(
    selectedOptions: string[],
    placeholderSignal: ReturnType<typeof signal>,
    defaultText: string,
  ): void {
    const count = selectedOptions.length;
    if (count === 1) {
      placeholderSignal.set(`${defaultText} (${selectedOptions[0]})`);
    } else if (count > 1) {
      placeholderSignal.set(`${defaultText} (${count})`);
    } else {
      placeholderSignal.set(defaultText);
    }
  }

  private emitFilters(): void {
    this.isFiltersClear.set(false);
    this.onFiltersChange.emit({
      search: this.searchTerm(),
      facilityTypes: this.selectedTypeOptions(),
      facilityStatuses: this.selectedStatusOptions(),
    });
    this.checkFiltersApplied();
  }

  private checkFiltersApplied(): void {
    const searchApplied = this.searchTerm().length;
    const typeApplied = this.selectedTypeOptions().length;
    const statusApplied = this.selectedStatusOptions().length;
    const filtersApplied = !!(searchApplied || typeApplied || statusApplied);
    this.isClearAllVisible.set(filtersApplied);
  }
}
