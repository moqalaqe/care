// TODO : This service probably will be moved to the 'services' folder from 'auth'
import { HttpClient } from '@angular/common/http';
import { DestroyRef, inject, Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';
import { environment } from '@environments/environment';

import { RegisterUser } from '@core/models/registerUser';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private readonly httpClient = inject(HttpClient);
  private readonly destroyRef = inject(DestroyRef);

  public registerUser(user: RegisterUser): Observable<boolean> {
    return this.httpClient.post<boolean>(`${environment.apiUrl}/user/api/v1/auth/register`, user);
  }

  public verify2FACode(code: number): Observable<boolean> {
    // can't be implemented because all the required services for back-end not working
    return of(String(code).length === 4);
  }

  public resend2FACode(): Observable<boolean> {
    // can't be implemented because all the required services for back-end not working
    return of(true);
  }

  public verifyEmailCode(email: string, code: string): Observable<string> {
    return this.httpClient.post<string>(
      `${environment.apiUrl}/user/api/v1/auth/confirm`,
      { email, code: String(code) },
      { responseType: 'text' as 'json' },
    );
  }

  public resendEmailCode(email: string): Observable<string> {
    // IMPORTANT: Confirm this endpoint with your backend developer!
    const resendUrl = `${environment.apiUrl}/user/api/v1/auth/resend-confirmation`;

    // This request might not need a body
    return this.httpClient.post<string>(resendUrl, null, {
      params: { email },
      responseType: 'text' as 'json',
    });
  }
}
