import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DropdownIdService {
  private dropDownId = 0;

  public generateDropdownId(): number {
    this.dropDownId += 1;
    return this.dropDownId;
  }
}
