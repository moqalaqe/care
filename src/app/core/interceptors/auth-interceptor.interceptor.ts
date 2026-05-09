import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';

import { WA_LOCAL_STORAGE } from '@ng-web-apis/common';

import { UserStateService } from '@core/services/authApiService/user-state-service.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const userState = inject(UserStateService);
  const localStorage = inject(WA_LOCAL_STORAGE);

  if (req.url.includes('/auth/login')) return next(req);

  const token = userState.getToken() || localStorage.getItem('token');

  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    });
  }

  return next(req);
};
