import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { environment } from '@environments/environment';

import { RegisterUser } from '@core/models/registerUser';
import { LoginAuthCredentials, AuthenticatedUser } from '@core/models/loginUser.model';

@Injectable({
  providedIn: 'root',
})
export class AuthApiService {
  private readonly httpClient = inject(HttpClient);

  public registerUser(user: RegisterUser): Observable<boolean> {
    return this.httpClient.post<boolean>(`${environment.apiUrl}/auth/`, user);
  }

  public login(user: LoginAuthCredentials): Observable<AuthenticatedUser> {
    return this.httpClient.post<AuthenticatedUser>(`${environment.apiUrl}/user/api/v1/auth/login`, user);
  }
}
