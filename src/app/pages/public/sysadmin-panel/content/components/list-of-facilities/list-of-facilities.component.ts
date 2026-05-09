import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';

import { FilterOptions } from '@core/models/filterOptions.model';
import { PaginatorComponent } from '@shared/components/paginator/paginator.component';
import { facilityList } from '@core/models/facility-list.mock';

import { FiltersBarComponent } from './filter-bar/filters-bar.component';
import { FacilityTableComponent } from './facility-table/facility-table.component';
import { Facility } from './facility.model';
import { SysadminFacilitiesService } from './services/sysadmin-facilities.service';

@Component({
  selector: 'mdcr-list-of-facilities',
  imports: [FiltersBarComponent, FacilityTableComponent, PaginatorComponent],
  templateUrl: './list-of-facilities.component.html',
  styleUrl: './list-of-facilities.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ListOfFacilitiesComponent implements OnInit {
  public readonly sysadminFacilitiesService = inject(SysadminFacilitiesService);

  public readonly PAGE_SIZE = signal<number>(10);
  public readonly page = signal<number>(1);
  public readonly totalItems = signal<number>(18);
  public readonly facilityList = signal<Facility[]>([]);
  // works with mock data, remove after sprint review
  public readonly filteredFacilityList = signal<Facility[]>([]);
  public readonly filterOptions = signal<FilterOptions | null>(null);

  public ngOnInit(): void {
    // this.getFacilities();
    this.getMockFacilities();
  }

  // works with mock data, remove after sprint review
  public applyFilters(): void {
    const currentFilters = this.filterOptions() || {};
    const statuses = currentFilters.facilityStatuses || [];
    const types = currentFilters.facilityTypes || [];
    const search = currentFilters.search || '';

    const filtered = this.facilityList().filter((facility: Facility) => {
      const matchesStatus = !statuses.length || statuses.includes('All') || statuses.includes(facility.status);
      const matchesType = !types.length || types.includes('All') || types.includes(facility.facilityType);
      const matchesSearch = !search || facility.facilityName.includes(search);

      return matchesStatus && matchesType && matchesSearch;
    });

    this.filteredFacilityList.set(this.getPagedData(filtered));
    this.totalItems.set(this.filteredFacilityList().length);
  }

  public setFilterOptions(filterOptions: FilterOptions): void {
    this.filterOptions.set(filterOptions);
    // this.getFacilities();
    this.getMockFacilities();

    // remove after sprint review
    this.applyFilters();
  }

  public onPageChange(newPage: number): void {
    this.page.set(newPage);
    // remove after sprint review
    this.applyFilters();
  }

  private getFacilities(): void {
    this.sysadminFacilitiesService.getFacilities(this.filterOptions()).subscribe((res: facilityList) => {
      this.facilityList.set(res.content);
      this.totalItems.set(res.totalElements);
    });
  }

  // works with mock data, remove after sprint review
  private getMockFacilities(): void {
    this.sysadminFacilitiesService.getMockFacilities().subscribe((res: facilityList) => {
      this.facilityList.set(res.content);
      // works with mock data, remove after sprint review
      this.filteredFacilityList.set(this.getPagedData(this.facilityList()));
    });
  }

  private getPagedData(filteredList: Facility[]): Facility[] {
    const start = (this.page() - 1) * this.PAGE_SIZE();
    return filteredList.slice(start, start + this.PAGE_SIZE());
  }
}
