import { FormGroup } from '@angular/forms';

export function matchPasswords(pass: string, confirm: string): (form: FormGroup) => void {
  return (form: FormGroup): void => {
    const passControl = form.get(pass);
    const confirmControl = form.get(confirm);

    if (!passControl || !confirmControl) return;

    if (confirmControl.errors && !confirmControl.errors['mismatch']) return;

    if (passControl.value !== confirmControl.value) {
      confirmControl.setErrors({ mismatch: true });
    } else {
      confirmControl.setErrors(null);
    }
  };
}
