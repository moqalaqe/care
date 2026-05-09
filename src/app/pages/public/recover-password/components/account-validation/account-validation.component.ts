import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, output, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { SVG } from '@core/consts/SVGs';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { RecoverPasswordService } from '@core/services/recover-password.service';
import { ButtonComponent } from '@shared/components/button/button.component';
import { InputComponent } from '@shared/components/input/input.component';
import { SessionTimeoutPopupComponent } from '@shared/components/session-timeout-popup/session-timeout-popup.component';
import { DialogService } from '@shared/components/dialog/dialog.service';
import { CodeVerificationComponent } from '@shared/components/code-verification/code-verification.component';
import { CodeVerificationType } from '@shared/components/code-verification/code-verification.consts';
import {
  CodeVerificationResult,
  CodeVerificationModel,
} from '@shared/components/code-verification/code-verification.model';
import { RecoveryUser } from '@core/models/recoveryUser';

import { emailOrPhoneValidator } from '../../validators/emailOrPhoneValidator';

const RESEND_TIMER_VALUE = 45;

@Component({
  selector: 'mdcr-account-validation',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    SessionTimeoutPopupComponent,
    RouterLink,
    ButtonComponent,
  ],
  templateUrl: './account-validation.component.html',
  styleUrl: './account-validation.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountValidationComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly recover = inject(RecoverPasswordService);
  private readonly dialogService = inject(DialogService);

  public readonly canReset = output<void>();

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly SVG = SVG;
  public readonly showSessionTimeoutModal = signal(false);

  public recoveryForm!: FormGroup;

  public ngOnInit(): void {
    this.recoveryForm = this.formBuilder.group({
      contact: ['', [Validators.required, emailOrPhoneValidator()]],
    });
  }

  public onSubmit(): void {
    if (!this.recoveryForm.valid) {
      this.markAllFieldsAsTouched();
      return;
    }

    const emailOrPhone = {
      email: this.recoveryForm.value.contact,
      phoneNumber: this.recoveryForm.value.contact,
    };

    this.sendResetCode(emailOrPhone);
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

  private sendResetCode(user: RecoveryUser): void {
    this.recover
      .sendResetCode(user)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.openCodeVerificationDialog();
        },
        error: (err) => {
          if (err.status === 404) {
            this.setContactNotFoundError();
          }
          if (typeof err.error === 'string' && err.error.includes('exhausted 3 attempts')) {
            this.showSessionTimeoutModal.set(true);
          }
        },
      });
  }

  private openCodeVerificationDialog(): void {
    const dialogRef = this.dialogService.open<CodeVerificationResult>(CodeVerificationComponent, {
      data: {
        title: 'Please enter the 6-digit code',
        subtitle: `We sent an activation code to ${this.recoveryForm.get('contact')?.value}`,
        type: CodeVerificationType.RecoveryWithEmail,
        resendMessage: 'Send another activation code',
        delayResend: true,
        customTimerValue: RESEND_TIMER_VALUE,
      } as CodeVerificationModel,
    });

    dialogRef.afterClosed.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((result) => {
      if (result?.succeed) {
        this.canReset.emit();
      }
    });
  }

  private setContactNotFoundError(): void {
    const control = this.recoveryForm.get('contact');
    control?.setErrors({ notFound: true });
    control?.markAsTouched();
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.recoveryForm.controls).forEach((key) => {
      this.recoveryForm.get(key)?.markAsTouched();
    });
  }
}
