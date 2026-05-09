import { ChangeDetectionStrategy, Component, OnInit, output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SVG } from '@core/consts/SVGs';
import { InputSearchComponent } from '@shared/components/input-search/input-search.component';
import { SingleSelectComponent } from '@shared/components/single-select/single-select.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { MultiSelectComponent } from '@shared/components/multi-select/multi-select.component';
import { MOCK_DOCTOR_DATA } from '@shared/mocks/doctors.mock';

import { FilterOption } from '../../models/filter.model';
import type { DoctorsFilters } from '../../models/filter.model';

type SortDirection = DoctorsFilters['sortBy'];

@Component({
  selector: 'mdcr-doctors-filters',
  imports: [CommonModule, InputSearchComponent, SingleSelectComponent, ButtonComponent, MultiSelectComponent],
  templateUrl: './doctors-filters.component.html',
  styleUrl: './doctors-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorsFiltersComponent implements OnInit {
  public readonly filtersChange = output<DoctorsFilters>();

  public readonly SVG = SVG;
  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public searchTerm = '';

  public languageOptions: FilterOption[] = [];
  public positionOptions: FilterOption[] = [];
  public sortOptions: { value: SortDirection; label: string }[] = [
    { value: 'asc', label: 'A–Z' },
    { value: 'desc', label: 'Z–A' },
  ];

  public selectedLanguages: string[] = [];
  public selectedPositions: string[] = [];
  public selectedSort: SortDirection = 'none';

  public ngOnInit(): void {
    const languages = new Set(
      MOCK_DOCTOR_DATA.flatMap(({ languages }) => (languages ?? []).map((language) => language.trim()).filter(Boolean)),
    );

    this.languageOptions = [...languages]
      .sort((a, b) => a.localeCompare(b))
      .map<FilterOption>((languages) => ({ value: languages.toLowerCase(), label: languages }));

    const positionSet = new Set<string>();
    for (const data of MOCK_DOCTOR_DATA) {
      if (data.position) positionSet.add(data.position.trim());
    }
    this.positionOptions = [...positionSet]
      .sort((a, b) => a.localeCompare(b))
      .map<FilterOption>((position) => ({ value: position.toLowerCase(), label: position }));
  }

  public onSearchChange(): void {
    this.emitFilters();
  }
  public onLanguageChange(): void {
    this.emitFilters();
  }
  public onPositionChange(): void {
    this.emitFilters();
  }

  public onSortChange(value: string): void {
    const normalized = value === '' ? 'none' : value;
    if (['none', 'asc', 'desc'].includes(normalized)) {
      this.selectedSort = normalized as SortDirection;
      this.emitFilters();
    }
  }

  public onClearAll(): void {
    this.searchTerm = '';
    this.selectedLanguages = [];
    this.selectedPositions = [];
    this.selectedSort = 'none';
    this.emitFilters();
  }

  private emitFilters(): void {
    const filters: DoctorsFilters = {
      searchTerm: this.searchTerm,
      languages: this.selectedLanguages,
      positions: this.selectedPositions,
      sortBy: this.selectedSort,
    };
    this.filtersChange.emit(filters);
  }
}
