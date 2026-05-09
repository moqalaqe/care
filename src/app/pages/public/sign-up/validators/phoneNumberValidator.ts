import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function phoneNumberValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Rule: Must start with '+' followed by exactly one space and then digits (no other chars)
    if (!/^\+\s\d+$/.test(control.value.trim())) {
      return { invalidFormat: true };
    }

    // Rule: Exactly one space (after '+')
    const trimmedValue = control.value.replace(/\s/g, '');
    const numSpaces = control.value.length - trimmedValue.length;
    if (numSpaces !== 1) {
      return { invalidSpaces: true };
    }

    // Extract numeric part after '+ '
    const numericPart = control.value.replace(/^\+\s/, '');

    // Rule: Numeric part must be digits only
    if (!/^\d+$/.test(numericPart)) {
      return { nonDigitCharacters: true };
    }

    // Rule: Min 5 and max 16 digits
    if (numericPart.length < 5 || numericPart.length > 16) {
      return { invalidLength: true };
    }

    return null;
  };
}
