import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';

import { WA_LOCAL_STORAGE } from '@ng-web-apis/common';
import { filter, switchMap, throwError } from 'rxjs';

import {
  CodeVerificationResult,
  CodeVerificationModel,
} from '@shared/components/code-verification/code-verification.model';
import { AuthApiService } from '@core/auth/auth-api.service';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { InputComponent } from '@shared/components/input/input.component';
import { DialogService } from '@shared/components/dialog/dialog.service';
import { CodeVerificationComponent } from '@shared/components/code-verification/code-verification.component';
import { CodeVerificationType } from '@shared/components/code-verification/code-verification.consts';
import {
  NotificationModes,
  NotificationTypes,
  NOTIFICATION_TEMPLATES,
} from '@shared/components/notification/notification.consts';
import { NotificationComponent } from '@shared/components/notification/notification.component';
import { ControlErrorsPipe } from '@shared/pipes/control-errors.pipe';
import { PhoneVerificationService } from '@shared/services/phone-verification.service';

import { formatFirstName, formatLastName, formatPhoneNumber, preparePhoneNumberForRequest } from './sign-up.utils';
import { ValidationErrorTypes } from '../../validators/validators.consts';
import { nameValidator } from '../../validators/nameValidator';
import { lastNameValidator } from '../../validators/lastNameValidator';
import { confirmPasswordValidator } from '../../validators/confirmPasswordValidator';
import { emailValidator } from '../../validators/emailValidator';
import { phoneNumberValidator } from '../../validators/phoneNumberValidator';
import { passwordValidator } from '../../validators/passwordValidator';

@Component({
  selector: 'mdcr-sign-up-form',
  imports: [InputComponent, ButtonComponent, ReactiveFormsModule, RouterLink, ControlErrorsPipe],
  templateUrl: './sign-up-form.component.html',
  styleUrl: './sign-up-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthApiService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly dialogService = inject(DialogService);
  private readonly localStorage = inject(WA_LOCAL_STORAGE);
  private readonly phoneVerificationService = inject(PhoneVerificationService);

  public readonly ValidationErrorTypes = ValidationErrorTypes;
  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public form!: FormGroup;

  public get confirmPasswordErrors(): ValidationErrors | null {
    const control = this.form.get('confirmPassword');
    return control?.touched && this.form.errors?.['passwordMismatch'] ? this.form.errors : null;
  }

  public get isFormInputsValid(): boolean {
    return Boolean(
      this.form.get('firstName')?.valid &&
        this.form.get('lastName')?.valid &&
        this.form.get('phoneNumber')?.valid &&
        this.form.get('email')?.valid &&
        this.form.get('password')?.valid &&
        this.form.get('confirmPassword')?.valid,
    );
  }

  public ngOnInit(): void {
    this.form = this.fb.group(
      {
        firstName: this.fb.control('', [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(20),
          nameValidator(),
        ]),
        lastName: this.fb.control('', [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(20),
          lastNameValidator(),
        ]),
        email: this.fb.control('', [Validators.required, emailValidator()]),
        phoneNumber: this.fb.control('', [Validators.required, phoneNumberValidator()]),
        password: this.fb.control('', [Validators.required, passwordValidator()]),
        confirmPassword: this.fb.control('', Validators.required),
        terms: this.fb.control(false, Validators.requiredTrue),
        privacy: this.fb.control(false, Validators.requiredTrue),
      },
      { validators: [confirmPasswordValidator()] },
    );

    this.setupFirstNameFormatting();
    this.setupLastNameFormatting();
    this.setupEmailFormatting();
    this.setupPhoneNumberFormatting();
  }

  public goToHomepage(): void {
    if (this.form.pristine) {
      this.router.navigate(['/']);
      return;
    }

    const dialogData = NOTIFICATION_TEMPLATES[NotificationTypes.LEAVE_REGISTRATION];
    const dialogRef = this.dialogService.open<boolean>(NotificationComponent, {
      data: dialogData,
    });

    dialogRef.afterClosed.pipe(filter(Boolean), takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      if (dialogData.submitMessage === 'Discard and Exit') {
        this.form.reset();
      }

      this.router.navigate(['/']);
    });
  }

  public checkBoxNotification(value: string): void {
    const templateKey = value === NotificationTypes.PRIVACY ? NotificationTypes.PRIVACY : NotificationTypes.TERMS;

    this.dialogService.open<boolean>(NotificationComponent, {
      data: NOTIFICATION_TEMPLATES[templateKey],
    });
  }

  public submitForm(): void {
    if (this.checkForActiveBan()) {
      return;
    }
    this.form.markAllAsTouched();

    if (!this.form.valid) {
      this.handleCheckboxValidation();
      return;
    }

    const { firstName, lastName, email, password } = this.form.value;
    const phoneNumber = preparePhoneNumberForRequest(this.form.value.phoneNumber);
    const requestBody = { firstName, lastName, email, phoneNumber, password };

    this.authService
      .registerUser(requestBody)
      .pipe(
        switchMap((response) => {
          if (response !== true) {
            return throwError(() => new Error('Unexpected response'));
          }

          return this.dialogService.open(NotificationComponent, {
            data: NOTIFICATION_TEMPLATES[NotificationTypes.CONFIRM_EMAIL],
          }).afterClosed;
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: () => {
          this.openEmailVerificationDialog();
        },
        error: (err) => this.handleRegistrationError(err),
      });
  }

  private checkForActiveBan(): boolean {
    const banEndStr = this.localStorage.getItem('email_verification_ban_end');
    if (!banEndStr) return false;

    const banEnd = parseInt(banEndStr, 10);
    if (isNaN(banEnd)) return false;

    if (banEnd > Date.now()) {
      const minutesLeft = Math.ceil((banEnd - Date.now()) / 60000);

      this.dialogService.open(NotificationComponent, {
        data: {
          title: 'Too Many Attempts',
          message: `You have exhausted 3 attempts to verify your email. Please, try again in ${minutesLeft} min.`,
          mode: NotificationModes.WARNING,
          submitMessage: 'OK',
          canUserDecide: false,
        },
      });

      return true;
    }

    this.localStorage.removeItem('email_verification_ban_end');
    return false;
  }

  private openEmailVerificationDialog(): void {
    const email = this.form.get('email')?.value;
    const dialogRef = this.dialogService.open<CodeVerificationResult>(CodeVerificationComponent, {
      data: {
        title: 'Please enter the 6-digit code',
        subtitle: `We sent an activation code to ${email}`,
        type: CodeVerificationType.RegistrationEmail,
        resendMessage: 'Send another activation code',
        delayResend: true,
        email,
      } as CodeVerificationModel,
    });

    dialogRef.afterClosed
      .pipe(
        switchMap(() => this.phoneVerificationService.openPhoneVerificationDialog('/sign-in')),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  private handleRegistrationConflict(errorMessage: string): void {
    const message = errorMessage.toLowerCase();

    if (message.includes('email exists but is not verified')) {
      this.handleUnverifiedEmailError();
      return;
    }
    if (message.includes('phone number exists but is not verified')) {
      this.handleUnverifiedPhoneError();
      return;
    }

    if (message.includes('phone number does not match the one registered for this email')) {
      this.handleEmailAlreadyExistError();
      return;
    }

    if (message.includes('phone number already exists')) {
      this.handlePhoneAlreadyExistsError();
      return;
    }
  }

  private setupFirstNameFormatting(): void {
    this.form
      .get('firstName')
      ?.valueChanges.pipe(filter(Boolean), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        const formattedValue = formatFirstName(value);

        if (formattedValue !== value) {
          this.form.get('firstName')?.setValue(formattedValue, { emitEvent: false });
        }
      });
  }

  private setupLastNameFormatting(): void {
    this.form
      .get('lastName')
      ?.valueChanges.pipe(filter(Boolean), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        const formattedValue = formatLastName(value);

        if (formattedValue !== value) {
          this.form.get('lastName')?.setValue(formattedValue, { emitEvent: false });
        }
      });
  }

  private setupPhoneNumberFormatting(): void {
    this.form
      .get('phoneNumber')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        const formattedValue = formatPhoneNumber(value);

        if (formattedValue !== value) {
          this.form.get('phoneNumber')?.setValue(formattedValue, { emitEvent: false });
        }
      });
  }

  private setupEmailFormatting(): void {
    this.form
      .get('email')
      ?.valueChanges.pipe(filter(Boolean), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        if (value.toLowerCase() !== value) {
          this.form.get('email')?.setValue(value.toLowerCase(), { emitEvent: false });
        }
      });
  }

  private handleCheckboxValidation(): void {
    const termsChecked = this.form.get('terms')?.value;
    const privacyChecked = this.form.get('privacy')?.value;

    if (!termsChecked && !privacyChecked) {
      this.checkBoxNotification(NotificationTypes.TERMS_AND_PRIVACY);
    } else if (!termsChecked) {
      this.checkBoxNotification(NotificationTypes.TERMS);
    } else if (!privacyChecked) {
      this.checkBoxNotification(NotificationTypes.PRIVACY);
    }
  }

  private handleRegistrationError(err: any): void {
    if ([409, 500].includes(err.status) && err.error?.message) {
      this.handleRegistrationConflict(err.error.message);
      return;
    }

    this.dialogService.open(NotificationComponent, {
      data: NOTIFICATION_TEMPLATES[NotificationTypes.COMMON_ERROR],
    });
  }

  private handleUnverifiedEmailError(): void {
    this.dialogService
      .open(NotificationComponent, {
        data: NOTIFICATION_TEMPLATES[NotificationTypes.CONFIRM_EMAIL],
      })
      .afterClosed.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.openEmailVerificationDialog());
  }

  private handleUnverifiedPhoneError(): void {
    this.dialogService.open(CodeVerificationComponent, {
      data: {
        type: CodeVerificationType.TwoFA,
        phoneNumber: this.form.get('phoneNumber')?.value,
      },
    });
  }

  private handleEmailAlreadyExistError(): void {
    const emailControl = this.form.get('email');
    if (emailControl) {
      emailControl.setErrors({ alreadyInUse: true });
      emailControl.markAsTouched();
    }
  }

  private handlePhoneAlreadyExistsError(): void {
    const phoneControl = this.form.get('phoneNumber');
    if (phoneControl) {
      phoneControl.setErrors({ alreadyInUse: true });
      phoneControl.markAsTouched();
    }
  }
}
