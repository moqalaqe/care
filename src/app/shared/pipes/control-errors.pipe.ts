import { Pipe, PipeTransform } from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';

@Pipe({
  name: 'mdcrControlErrors',
  standalone: true,
  pure: false,
})
export class ControlErrorsPipe implements PipeTransform {
  public transform(control: AbstractControl | null): ValidationErrors | null {
    if (!control) {
      return null;
    }
    return control.touched ? control.errors : null;
  }
}
