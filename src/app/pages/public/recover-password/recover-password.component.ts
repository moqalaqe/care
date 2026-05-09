import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { AccountValidationComponent } from './components/account-validation/account-validation.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';

@Component({
  selector: 'mdcr-recover-password',
  imports: [AccountValidationComponent, ResetPasswordComponent],
  templateUrl: './recover-password.component.html',
  styleUrl: './recover-password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecoverPasswordComponent {
  public readonly isAccountValid = signal(false);

  public onAccountValidated(): void {
    this.isAccountValid.set(true);
  }
}
