import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

import { SVG } from '@core/consts/SVGs';
import { FilterOption } from '@pages/public/our-doctors/models/filter.model';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { InputSearchComponent } from '@shared/components/input-search/input-search.component';
import { MultiSelectComponent } from '@shared/components/multi-select/multi-select.component';

import { MOCK_HEALTHCARE_FACILITIES_DATA } from '../mocks/healthcare-facilities.mock';

@Component({
  selector: 'mdcr-healthcare-facilities-filters',
  imports: [InputSearchComponent, MultiSelectComponent, ButtonComponent],
  templateUrl: './healthcare-facilities-filters.component.html',
  styleUrl: './healthcare-facilities-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthcareFacilitiesFiltersComponent implements OnInit {
  public readonly SVG = SVG;
  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public facilityTypeOptions: FilterOption[] = [];
  public locationOptions: FilterOption[] = [];

  public ngOnInit(): void {
    const facilityTypes = new Set(
      MOCK_HEALTHCARE_FACILITIES_DATA.map((facility) => facility.facilityType).filter(Boolean),
    );
    this.facilityTypeOptions = [...facilityTypes]
      .sort((a, b) => a.localeCompare(b))
      .map<FilterOption>((type) => ({ value: type.toLowerCase(), label: type }));

    const locations = new Set(MOCK_HEALTHCARE_FACILITIES_DATA.map((facility) => facility.city).filter(Boolean));
    this.locationOptions = [...locations]
      .sort((a, b) => a.localeCompare(b))
      .map<FilterOption>((location) => ({ value: location.toLowerCase(), label: location }));
  }
}
