import { Injectable, computed, signal } from '@angular/core';

import { MOCK_DOCTOR_DATA } from '@shared/mocks/doctors.mock';
import { DEFAULT_FILTERS } from '@core/consts/filters';

import { Doctor } from '../models/doctor.model';
import { DoctorsFilters } from '../models/filter.model';

@Injectable()
export class DoctorsStore {
  public readonly doctors = signal<Doctor[]>([]);

  public readonly filters = signal<DoctorsFilters>(DEFAULT_FILTERS);

  public readonly filteredDoctors = computed(() => {
    const filters = this.filters();
    let result = this.doctors();

    const searchTerm = (filters.searchTerm ?? '').trim().toLowerCase();
    if (searchTerm) {
      result = result.filter(
        (d) =>
          d.firstName.toLowerCase().includes(searchTerm) ||
          d.lastName.toLowerCase().includes(searchTerm) ||
          d.position.toLowerCase().includes(searchTerm),
      );
    }

    if (filters.languages?.length) {
      const langs = new Set(filters.languages.map((l) => l.toLowerCase()));
      result = result.filter((d) => d.languages.some((l) => langs.has(l.toLowerCase())));
    }

    if (filters.positions?.length) {
      const pos = new Set(filters.positions.map((p) => p.toLowerCase()));
      result = result.filter((d) => pos.has(d.position.toLowerCase()));
    }

    if (filters.sortBy) {
      const sorted = [...result];
      if (filters.sortBy === 'asc') sorted.sort((a, b) => a.lastName.localeCompare(b.lastName));
      if (filters.sortBy === 'desc') sorted.sort((a, b) => b.lastName.localeCompare(a.lastName));
      result = sorted;
    }
    return result;
  });

  // TODO: replace by valid data when backend is ready
  public loadFromMock(): void {
    this.doctors.set(MOCK_DOCTOR_DATA);
  }

  public setDoctors(list: Doctor[]): void {
    this.doctors.set(list);
  }

  public patchFilters(patch: Partial<DoctorsFilters>): void {
    this.filters.update((filters) => ({ ...filters, ...patch }));
  }

  public clearFilters(): void {
    this.filters.set(DEFAULT_FILTERS);
  }
}
