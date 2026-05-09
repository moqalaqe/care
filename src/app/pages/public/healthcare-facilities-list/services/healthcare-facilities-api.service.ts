import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

import { MOCK_HEALTHCARE_FACILITIES_DATA } from '../mocks/healthcare-facilities.mock';
import { HealthcareFacility } from '../models/healthcare-facility.model';

@Injectable({ providedIn: 'root' })
export class HealthcareFacilitiesApiService {
  public getHealthcareFacilities(): Observable<HealthcareFacility[]> {
    return of(MOCK_HEALTHCARE_FACILITIES_DATA);
  }
}
