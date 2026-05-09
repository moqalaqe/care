import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { environment } from '@environments/environment';

import { Facility } from '@core/models/facility.model';

@Injectable({ providedIn: 'root' })
export class FacilityApiService {
  private readonly http = inject(HttpClient);

  public getFacilityById(facilityId: string): Observable<Facility> {
    return this.http.get<Facility>(`${environment.apiUrl}/user/api/v1/facilities/${facilityId}/public-profile`);
  }

  public getFacilityPublicProfilePicture(facilityId: string): Observable<Blob> {
    return this.http.get(`${environment.apiUrl}/user/api/v1/facilities/${facilityId}/photo/view`, {
      responseType: 'blob',
    });
  }
}
