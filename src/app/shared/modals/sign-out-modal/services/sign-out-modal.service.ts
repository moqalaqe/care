import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SignOutModalService {
  public readonly isModalOpened = signal(false);

  public open(): void {
    this.isModalOpened.set(true);
  }

  public close(): void {
    this.isModalOpened.set(false);
  }
}
