import { ValidatorFn } from '@angular/forms';

export function confirmPasswordValidator(): ValidatorFn {
  return (control) => {
    if (control.get('password')?.value === control.get('confirmPassword')?.value) return null;

    return { passwordMismatch: true };
  };
}
