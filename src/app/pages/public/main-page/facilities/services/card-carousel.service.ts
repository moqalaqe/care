import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';

import { UnitInfo } from '@shared/components/carousel/carousel.model';

import { FACILITIES_CAROUSEL_CONTENT } from '../../facilities/facilities.consts';

@Injectable({
  providedIn: 'root',
})
export class CardCarouselApiService {
  private readonly http = inject(HttpClient);

  //TODO: should implement backend request
  public getCardCarouselData(): Observable<UnitInfo[]> {
    return of(FACILITIES_CAROUSEL_CONTENT);
  }
}
