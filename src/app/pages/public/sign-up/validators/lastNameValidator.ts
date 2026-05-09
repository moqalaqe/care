import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function lastNameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Rule: No spaces at the beginning or at the end
    if (control.value.startsWith(' ') || control.value.endsWith(' ')) {
      return { leadingTrailingSpace: true };
    }

    // Rule: No hyphens or apostrophes at the beginning or at the end
    const firstChar = control.value.charAt(0);
    const lastChar = control.value.slice(-1);
    if (['-', "'"].includes(firstChar) || ['-', "'"].includes(lastChar)) {
      return { leadingTrailingSpecialChar: true };
    }

    // Rule: Only Latin letters, spaces, '-', and ''' are allowed
    if (!/^[a-zA-Z\s-']*$/.test(control.value)) {
      return { invalidCharacters: true };
    }

    // Rule: No consecutive special characters or spaces.
    if (/\s{2,}|-{2,}|'{2,}/.test(control.value) || /\s-|-\s|\s'|'\s/.test(control.value)) {
      return { adjacentSpecialCharsOrSpace: true };
    }

    // No adjacent hyphens, apostrophes, or spaces.
    if (/\s{2,}|-{2,}|'{2,}|\s-|-\s|\s'|'\s|-'|'-/.test(control.value)) {
      return { adjacentSpecialCharsOrSpace: true };
    }

    return null;
  };
}
