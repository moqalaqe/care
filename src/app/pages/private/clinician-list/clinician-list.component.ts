import { ChangeDetectionStrategy, Component, OnInit, inject, signal, DestroyRef } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { ClinicianListItem } from '@core/models/clinician-list.model';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputSearchComponent } from '@shared/components/input-search/input-search.component';
import { MultiSelectComponent } from '@shared/components/multi-select/multi-select.component';
import { SingleSelectComponent } from '@shared/components/single-select/single-select.component';
import { PaginatorComponent } from '@shared/components/paginator/paginator.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { normalize, matchesSearch, sortClinicians } from '@pages/private/clinician-list/clinician.utils';

import { ClinicianMockApiService } from './clinician-mock-api.service';
import { POSITIONS, SORT_OPTIONS } from './clinician-list.consts';

type SortOrder = 'asc' | 'desc' | '';

@Component({
  selector: 'mdcr-clinician-list',
  imports: [ButtonComponent, InputSearchComponent, MultiSelectComponent, SingleSelectComponent, PaginatorComponent],
  templateUrl: './clinician-list.component.html',
  styleUrl: './clinician-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClinicianListComponent implements OnInit {
  private readonly clinicianApiService = inject(ClinicianMockApiService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  public readonly clinicians = signal<ClinicianListItem[]>([]);
  public readonly searchTerm = signal<string>('');
  public readonly positionFilter = signal<string[]>([]);
  public readonly sortOrder = signal<SortOrder>('');
  public readonly page = signal<number>(1);
  public readonly PAGE_SIZE = 10;
  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public readonly allClinicians = signal<ClinicianListItem[]>([]);

  public readonly POSITIONS = POSITIONS;

  public readonly SORT_OPTIONS = SORT_OPTIONS;

  public ngOnInit(): void {
    this.clinicianApiService
      .getClinicians()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data) => {
        this.allClinicians.set(data);
        this.applyFilters();
      });
  }

  public onBackHome(): void {
    this.router.navigate(['/']);
  }

  public onAddClinician(): void {
    // TODO: implement add clinician
  }

  public onDeleteClinician(): void {
    // TODO: implement delete clinician
  }

  public onSearch(value: string): void {
    this.searchTerm.set(value.toLowerCase());
    this.page.set(1);
    this.applyFilters();
  }

  public onPositionChange(values: string[]): void {
    this.positionFilter.set(values);
    this.page.set(1);
    this.applyFilters();
  }

  public onSortChange(order: string): void {
    this.sortOrder.set(order === 'asc' || order === 'desc' ? order : '');
    this.applyFilters();
  }

  public onPageChange(newPage: number): void {
    this.page.set(newPage);
    this.applyFilters();
  }

  private applyFilters(): void {
    let filteredClinicians = this.allClinicians().slice();

    if (this.searchTerm()) {
      const search = normalize(this.searchTerm());
      filteredClinicians = filteredClinicians.filter((d) => matchesSearch(d, search));
    }

    if (this.positionFilter().length) {
      filteredClinicians = filteredClinicians.filter((d) => this.positionFilter().includes(d.position));
    }

    if (this.sortOrder()) {
      filteredClinicians = sortClinicians(filteredClinicians, this.sortOrder() as Exclude<SortOrder, ''>);
    }

    const start = (this.page() - 1) * this.PAGE_SIZE;
    const paged = filteredClinicians.slice(start, start + this.PAGE_SIZE);

    this.clinicians.set(paged);
  }
}
