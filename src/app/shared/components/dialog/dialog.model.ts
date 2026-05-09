import { Injectable } from '@angular/core';

import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DialogConfig<D = unknown> {
  public data?: D;
}

@Injectable({
  providedIn: 'root',
})
export class DialogRef<T = unknown> {
  private readonly afterClosedSubject = new Subject<T>();

  public get afterClosed(): Observable<T> {
    return this.afterClosedSubject.asObservable();
  }

  public close(result?: T): void {
    this.afterClosedSubject.next(result!);
  }
}
