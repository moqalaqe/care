import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { SVG } from '@core/consts/SVGs';
import { RecoverPasswordService } from '@core/services/recover-password.service';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { SessionTimeoutPopupComponent } from '@shared/components/session-timeout-popup/session-timeout-popup.component';
import { passwordValidator } from '@pages/public/sign-up/validators/passwordValidator';

import { matchPasswords } from '../../validators/matchPasswords';

@Component({
  selector: 'mdcr-reset-password',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    SessionTimeoutPopupComponent,
    RouterLink,
    ButtonComponent,
  ],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResetPasswordComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly recover = inject(RecoverPasswordService);

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly SVG = SVG;

  public readonly showSessionTimeoutModal = signal(false);

  public resetForm!: FormGroup;

  public ngOnInit(): void {
    this.resetForm = this.formBuilder.group(
      {
        password: ['', [Validators.required, passwordValidator()]],
        confirmPassword: ['', [Validators.required]],
      },
      { validators: matchPasswords('password', 'confirmPassword') },
    );
  }

  public onSubmit(): void {
    if (!this.resetForm.valid) {
      this.markAllFieldsAsTouched();
      return;
    }

    const { password, confirmPassword } = this.resetForm.value;
    this.confirmResetPassword(password, confirmPassword);
  }

  public onExtendSession(): void {
    this.showSessionTimeoutModal.set(false);
  }

  public onCancelSession(): void {
    this.showSessionTimeoutModal.set(false);
    this.router.navigate(['/']);
  }

  public goToSignInpage(): void {
    this.router.navigate(['/sign-in']);
  }

  private confirmResetPassword(password: string, confirmPassword: string): void {
    this.recover
      .setNewPassword(password, confirmPassword)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.router.navigate(['/sign-in']);
      });
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.resetForm.controls).forEach((key) => {
      this.resetForm.get(key)?.markAsTouched();
    });
  }
}
