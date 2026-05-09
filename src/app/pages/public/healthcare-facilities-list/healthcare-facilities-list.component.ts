import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { BillboardComponent } from '@shared/components/billboard/billboard.component';

import { HealthcareFacilitiesApiService } from './services/healthcare-facilities-api.service';
import { HealthcareFacilitiesFiltersComponent } from './healthcare-facilities-filters/healthcare-facilities-filters.component';
import { HealthcareFacilitiesTableComponent } from './healthcare-facilities-table/healthcare-facilities-table.component';

@Component({
  selector: 'mdcr-healthcare-facilities-list',
  imports: [BillboardComponent, HealthcareFacilitiesFiltersComponent, HealthcareFacilitiesTableComponent],
  templateUrl: './healthcare-facilities-list.component.html',
  styleUrl: './healthcare-facilities-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthcareFacilitiesListComponent {
  private readonly healthcareFacilitiesApiService = inject(HealthcareFacilitiesApiService);

  public readonly healthcareFacilities = toSignal(this.healthcareFacilitiesApiService.getHealthcareFacilities(), {
    initialValue: [],
  });
}
