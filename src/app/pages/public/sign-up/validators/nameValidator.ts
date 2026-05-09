import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Rule: No spaces at the beginning or at the end
    if (control.value.startsWith(' ') || control.value.endsWith(' ')) {
      return { leadingTrailingSpace: true };
    }

    // Rule: No hyphens at the beginning or at the end
    if (control.value.startsWith('-') || control.value.endsWith('-')) {
      return { leadingTrailingHyphen: true };
    }

    // Rule: No double spaces are allowed
    if (/\s{2,}/.test(control.value)) {
      return { consecutiveSpaces: true };
    }

    // Rule: No double hyphens are allowed
    if (/-{2,}/.test(control.value)) {
      return { consecutiveHyphens: true };
    }

    // Rule: No adjacent spaces and hyphens are allowed
    if (/\s-|-\s/.test(control.value)) {
      return { adjacentSpaceHyphen: true };
    }

    // Rule: Only Latin letters, spaces, and '-' are allowed
    if (!/^[a-zA-Z\s-]*$/.test(control.value)) {
      return { invalidCharacters: true };
    }

    return null;
  };
}
