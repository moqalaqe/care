import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';
import { environment } from '@environments/environment';

import { PublicDoctorProfileDto } from '@core/models/doctor.model';

@Injectable({ providedIn: 'root' })
export class DoctorApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/doctors`;

  public getPublicProfile(id: string): Observable<PublicDoctorProfileDto> {
    return this.http.get<PublicDoctorProfileDto>(`${this.baseUrl}/${id}/public-profile`);
  }

  public getPhotoUrl(id: string): string {
    return `${this.baseUrl}/${id}/photo`;
  }

  public getPublicVisibility(id: string): Observable<{ public: boolean }> {
    return this.http.get<{ public: boolean }>(`${this.baseUrl}/${id}/public-visibility`);
  }
}
