import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NewsletterApiService {
  public subscribeToNews(): Observable<boolean> {
    //TODO: MOCK response (always true))
    return of(true);
  }
}
