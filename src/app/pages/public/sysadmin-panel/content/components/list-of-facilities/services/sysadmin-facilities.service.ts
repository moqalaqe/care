import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';
import { environment } from '@environments/environment';

import { MOCK_FACILITY_LIST } from '@shared/mocks/facilities.mock';
import { FilterOptions } from '@core/models/filterOptions.model';

import { Facility } from '../facility.model';

@Injectable({
  providedIn: 'root',
})
export class SysadminFacilitiesService {
  private readonly http = inject(HttpClient);
  // works with mock data, remove after sprint review
  public readonly facilityList: Facility[] = MOCK_FACILITY_LIST;

  // works with mock data, remove after sprint review
  public getMockFacilities(): Observable<any> {
    return of({
      content: this.facilityList,
    });
  }

  public getFacilities(filterOptions: FilterOptions | null): Observable<any> {
    const params = this.setParams(filterOptions);

    return this.http.get(`${environment.apiUrl}/user/api/v1/sysadmin/facilities`, { params });
  }

  private setParams(options: FilterOptions | null): HttpParams {
    if (!options) return new HttpParams();
    let params = new HttpParams();

    const { search, facilityTypes, facilityStatuses, sortOrder, page } = options;

    if (search) params = params.set('search', search);

    if (facilityTypes?.length) {
      facilityTypes.forEach((type) => (params = params.append('facilityTypes', type)));
    }

    if (facilityStatuses?.length) {
      facilityStatuses.forEach((status) => (params = params.append('facilityStatus', status)));
    }

    if (sortOrder) params = params.set('sortOrder', sortOrder);
    if (page != null) params = params.set('page', page);

    return params;
  }
}
