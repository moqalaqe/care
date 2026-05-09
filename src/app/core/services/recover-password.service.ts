import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { environment } from '@environments/environment';
import { Observable, tap } from 'rxjs';

import { RecoveryUser } from '@core/models/recoveryUser';

@Injectable({
  providedIn: 'root',
})
export class RecoverPasswordService {
  private readonly httpClient = inject(HttpClient);

  private email = '';
  private phoneNumber = '';
  private token = '';

  public sendResetCode(user: RecoveryUser): Observable<string> {
    this.email = user.email;
    this.phoneNumber = user.phoneNumber;
    return this.httpClient
      .post(`${environment.apiUrl}/user/api/v1/auth/forgotPassword`, user, { responseType: 'text' })
      .pipe(
        tap((token) => {
          this.token = token;
        }),
      );
  }

  public confirmResetCode(code: string): Observable<string> {
    const validateCode = {
      email: this.email,
      code: code,
    };
    return this.httpClient.post(`${environment.apiUrl}/user/api/v1/auth/verify-password-reset-code`, validateCode, {
      responseType: 'text',
    });
  }

  public setNewPassword(newPassword: string, confirmPassword: string): Observable<string> {
    const user = {
      resetToken: this.token,
      newPassword: newPassword,
      confirmPassword: confirmPassword,
    };
    return this.httpClient.post(`${environment.apiUrl}/user/api/v1/auth/reset-password`, user, {
      responseType: 'text',
    });
  }

  public reSendResetCode(): Observable<string> {
    const user = {
      email: this.email,
      phoneNumber: this.phoneNumber,
    };
    return this.httpClient.post(`${environment.apiUrl}/user/api/v1/auth/forgotPassword`, user, {
      responseType: 'text',
    });
  }
}
