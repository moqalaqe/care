import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value || '';

    // Rule: No spaces
    if (/\s/.test(value)) {
      return { noSpaces: true };
    }

    // Rule: Min 8 and max 20 characters
    if (value.length < 8 || value.length > 20) {
      return { length: true };
    }

    // Rule: At least 1 uppercase, 1 lowercase, 1 digit, 1 special character
    const hasUppercase = /[A-Z]/.test(value);
    const hasLowercase = /[a-z]/.test(value);
    const hasDigit = /\d/.test(value);
    const hasSpecialChar = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value);

    if (!hasUppercase || !hasLowercase || !hasDigit || !hasSpecialChar) {
      return { strongPassword: true };
    }

    // Rule: No more than 2 identical characters in a row
    if (/(.)\1{2,}/.test(value)) {
      return { consecutiveChars: true };
    }

    return null;
  };
}
