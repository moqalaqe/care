import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

import { ClinicianListItem } from '@core/models/clinician-list.model';

import { CLINICIAN_LIST_ITEMS } from './clinician-mock-data.const';

@Injectable({ providedIn: 'root' })
export class ClinicianMockApiService {
  private clinicians = CLINICIAN_LIST_ITEMS;

  public getClinicians(): Observable<ClinicianListItem[]> {
    return of(this.clinicians);
  }

  public addClinician(dto: ClinicianListItem): Observable<ClinicianListItem> {
    const newClinician: ClinicianListItem = { ...dto, id: crypto.randomUUID() };
    this.clinicians.push(newClinician);
    return of(newClinician);
  }

  public editClinician(id: string, dto: Partial<ClinicianListItem>): Observable<ClinicianListItem> {
    const index = this.clinicians.findIndex((d) => d.id === id);
    if (index > -1) {
      this.clinicians[index] = { ...this.clinicians[index], ...dto };
    }
    return of(this.clinicians[index]);
  }

  public deleteClinician(id: string): Observable<void> {
    this.clinicians = this.clinicians.filter((d) => d.id !== id);
    return of(undefined);
  }
}
