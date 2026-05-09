import { ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';

import { emailValidator } from '@pages/public/sign-up/validators/emailValidator';
import { phoneNumberValidator } from '@pages/public/sign-up/validators/phoneNumberValidator';

export function emailOrPhoneValidator(): ValidatorFn {
  const emailValidatorFn = emailValidator();
  const phoneValidatorFn = phoneNumberValidator();

  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value?.trim();
    if (!value) return null;

    const isEmailValid = emailValidatorFn(control) === null;
    const isPhoneValid = phoneValidatorFn(control) === null;

    return isEmailValid || isPhoneValid ? null : { emailOrPhone: true };
  };
}
