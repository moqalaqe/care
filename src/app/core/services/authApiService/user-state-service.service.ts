import { inject, Injectable, signal } from '@angular/core';

import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { WA_LOCAL_STORAGE } from '@ng-web-apis/common';

import { LoginAuthCredentials, AuthenticatedUser } from '@core/models/loginUser.model';

import { AuthApiService } from './auth-service.service';

@Injectable({ providedIn: 'root' })
export class UserStateService {
  private readonly authApi = inject(AuthApiService);
  private readonly localStorage = inject(WA_LOCAL_STORAGE);

  public readonly isLoggedIn = signal(false);

  public readonly token = signal<string | null>(null);

  public login(request: LoginAuthCredentials): Observable<AuthenticatedUser> {
    return this.authApi.login(request).pipe(
      tap((res) => {
        this.token.set(res.accessToken);
        this.localStorage.setItem('token', res.accessToken);
        this.isLoggedIn.set(true);
      }),
    );
  }

  public logout(): void {
    this.token.set(null);
    this.localStorage.removeItem('token');
    this.isLoggedIn.set(false);
  }

  public getToken(): string | null {
    return this.token();
  }
}
