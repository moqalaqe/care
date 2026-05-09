import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PaginatorComponent } from '@shared/components/paginator/paginator.component';

import { HealthcareFacilityCardComponent } from '../healthcare-facility-card/healthcare-facility-card.component';
import { HealthcareFacility } from '../models/healthcare-facility.model';

@Component({
  selector: 'mdcr-healthcare-facilities-table',
  imports: [HealthcareFacilityCardComponent, PaginatorComponent],
  templateUrl: './healthcare-facilities-table.component.html',
  styleUrl: './healthcare-facilities-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthcareFacilitiesTableComponent {
  private readonly router = inject(Router);

  public readonly healthcareFacilities = input<HealthcareFacility[]>([]);

  public readonly page = signal(1);
  public readonly pageSize = signal(12);

  public readonly pagedHealthcareFacilities = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    const end = start + this.pageSize();

    return this.healthcareFacilities().slice(start, end);
  });

  public onPageChange(page: number): void {
    this.page.set(page);
  }

  public navigateToHealthcareFacility(facilityId: string): void {
    this.router.navigate(['/healthcare-facilities', facilityId]);
  }
}
