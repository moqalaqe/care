import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  signal,
  viewChildren,
} from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { interval, Subscription } from 'rxjs';
import { WA_LOCAL_STORAGE } from '@ng-web-apis/common';

import { REGEX } from '@core/consts/RegExp';
import { TimeFormatPipe } from '@shared/pipes/time-format.pipe';
import { AuthApiService } from '@core/auth/auth-api.service';
import { NotificationModes } from '@shared/components/notification/notification.consts';
import { NotificationComponent } from '@shared/components/notification/notification.component';
import { RecoverPasswordService } from '@core/services/recover-password.service';

import { DialogConfig, DialogRef } from '../dialog/dialog.model';
import { CodeVerificationModel, CodeVerificationResult } from './code-verification.model';
import { ButtonComponent } from '../button/button.component';
import { BUTTON_STYLES } from '../button/button.consts';
import { CodeVerificationType, DEFAULT_TIMER_VALUE } from './code-verification.consts';
import { getBanKey, getBanMessage } from './code-verification.utils';
import { DialogService } from '../dialog/dialog.service';

const TOO_MANY_ATTEMPTS = {
  title: 'Too Many Attempts',
  message: '',
  mode: NotificationModes.WARNING,
  submitMessage: 'Come Back in 30 min',
  canUserDecide: false,
};

const BAN_DURATION_MS = 30 * 60 * 1000;

@Component({
  selector: 'mdcr-code-verification',
  imports: [ButtonComponent, ReactiveFormsModule, TimeFormatPipe],
  templateUrl: './code-verification.component.html',
  styleUrl: './code-verification.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeVerificationComponent implements OnInit, AfterViewInit {
  private readonly dialogService = inject(DialogService);
  private readonly document = inject(DOCUMENT);
  private readonly fb = inject(FormBuilder);
  private readonly dialogConfig = inject(DialogConfig);
  private readonly authApiService = inject(AuthApiService);
  private readonly recoveryService = inject(RecoverPasswordService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly localStorage = inject(WA_LOCAL_STORAGE);
  private readonly dialogRef = inject(DialogRef);

  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public readonly canResend = signal(true);
  public readonly timerValue = signal(DEFAULT_TIMER_VALUE);
  public readonly showVerificationFailedMessage = signal(false);
  public readonly onVerify = signal(false);
  public readonly attemptsLeft = signal(3);

  public configData!: CodeVerificationModel;
  public form!: FormGroup;

  private readonly inputs = viewChildren('codeInput');

  private intervalRef: Subscription | null = null;

  public get codeDigits(): AbstractControl<string>[] {
    return (this.form.get('codeDigits') as FormArray).controls;
  }

  public ngOnInit(): void {
    this.configData = this.dialogConfig.data;
    this.form = this.createFormGroup();

    const initialTimer = this.configData.customTimerValue ?? DEFAULT_TIMER_VALUE;
    this.timerValue.set(initialTimer);

    this.canResend.set(!this.configData.delayResend);
    if (!this.canResend()) {
      this.startTimer();
    }

    // TODO: Will remove after backend is ready
    if (this.checkForActiveBan(this.configData.type)) {
      return;
    }
  }

  public ngAfterViewInit(): void {
    this.focusOnFirstInput();
  }

  public onClose(): void {
    const result = {
      succeed: false,
      restrictUser: false,
    } as CodeVerificationResult;

    this.dialogRef.close(result);
  }

  public onResend(): void {
    this.showVerificationFailedMessage.set(false);
    this.form.reset();
    this.focusOnFirstInput();

    if (this.intervalRef && !this.intervalRef.closed) {
      this.intervalRef.unsubscribe();
    }

    switch (this.configData.type) {
      case CodeVerificationType.TwoFA: {
        this.authApiService
          .resend2FACode()
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(() => {
            this.timerValue.set(DEFAULT_TIMER_VALUE);
            this.startTimer();
            this.canResend.set(false);
          });
        break;
      }
      case CodeVerificationType.RegistrationEmail: {
        if (!this.configData.email) return;
        this.authApiService
          .resendEmailCode(this.configData.email)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: () => {
              this.form.reset();
              this.focusOnFirstInput();
              this.timerValue.set(DEFAULT_TIMER_VALUE);
              this.startTimer();
              this.canResend.set(false);
              this.showVerificationFailedMessage.set(false);
            },
            error: (err) => {
              console.error('Failed to resend code:', err);
            },
          });
        break;
      }
      case CodeVerificationType.RecoveryWithEmail:
      case CodeVerificationType.RecoveryWithPhoneNumber: {
        this.recoveryService.reSendResetCode().pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
        break;
      }
    }
  }

  public onSubmit(): void {
    if (this.onVerify()) {
      return;
    }

    this.onVerify.set(true);

    switch (this.configData.type) {
      case CodeVerificationType.TwoFA:
        this.verify2FACode();
        break;
      case CodeVerificationType.RegistrationEmail:
        this.verifyEmailCode();
        break;
      case CodeVerificationType.RecoveryWithEmail:
        this.recoveryWithEmail();
        break;
      case CodeVerificationType.RecoveryWithPhoneNumber:
        this.recoveryWithPhoneNumber();
        break;
    }
  }

  public onInput(event: Event, index: number): void {
    if (this.showVerificationFailedMessage()) {
      this.showVerificationFailedMessage.set(false);
    }

    const input = event.target as HTMLInputElement;
    const enteredValue = (event as InputEvent).data!;

    if (REGEX.notDigit.test(input.value)) {
      this.allowOnlyDigits(input.value, index);
      return;
    }

    this.replaceCodeDigitIfFilled(input.value, index, enteredValue);
    this.autoMoveToNextInput(input, index);
  }

  private recoveryWithEmail(): void {
    const enteredCode = String(this.form.value.codeDigits.join(''));

    this.recoveryService
      .confirmResetCode(enteredCode)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          const result = {
            succeed: true,
            restrictUser: false,
          } as CodeVerificationResult;

          this.dialogRef.close(result);
        },
        error: () => {
          this.handleVerificationFailure();
        },
      });
  }

  private recoveryWithPhoneNumber(): void {
    // TODO: Canceled for now, phone number send code on email
  }

  private verify2FACode(): void {
    // TODO: work with real API and return real data
    const enteredCode = this.form.value.codeDigits.join('');

    if (enteredCode === '7675') {
      const result = {
        succeed: true,
        restrictUser: false,
      } as CodeVerificationResult;

      this.dialogRef.close(result);
    } else {
      this.handleVerificationFailure();
    }
  }

  private verifyEmailCode(): void {
    const enteredCode = this.form.value.codeDigits.join('');
    const email = this.configData?.email;

    if (!email || !enteredCode) {
      this.handleVerificationFailure();
      return;
    }

    this.authApiService
      .verifyEmailCode(email, enteredCode)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          const result = {
            succeed: true,
            restrictUser: false,
          } as CodeVerificationResult;
          this.localStorage.removeItem('email_verification_ban_end');
          this.dialogRef.close(result);
        },
        error: () => {
          this.handleVerificationFailure();
        },
      });
  }

  private handleVerificationFailure(): void {
    this.showVerificationFailedMessage.set(true);
    this.onVerify.set(false);

    this.attemptsLeft.update((number) => --number);

    if (this.attemptsLeft() === 0) {
      this.handleMaxAttemptsReached();
    }
  }

  private handleMaxAttemptsReached(): void {
    const result = {
      succeed: false,
      restrictUser: true,
    } as CodeVerificationResult;

    this.dialogRef.close(result);
    this.setBan(this.configData.type);
  }

  private showBanDialog(type: CodeVerificationType, banEnd: number): void {
    const message = getBanMessage(type, banEnd);

    this.dialogService.open(NotificationComponent, {
      data: { ...TOO_MANY_ATTEMPTS, message },
    });
  }

  private setBan(type: CodeVerificationType): void {
    const banEnd = Date.now() + BAN_DURATION_MS;
    const banKey = getBanKey(type);

    this.localStorage.setItem(banKey, banEnd.toString());
    this.showBanDialog(type, banEnd);
  }

  private checkForActiveBan(type?: CodeVerificationType): boolean {
    const banKey = getBanKey(type ?? CodeVerificationType.RegistrationEmail);
    const banEndStr = this.localStorage.getItem(banKey);
    if (!banEndStr) return false;

    const banEnd = parseInt(banEndStr, 10);
    if (banEnd > Date.now()) {
      this.showBanDialog(type ?? CodeVerificationType.RegistrationEmail, banEnd);
      return true;
    }

    this.localStorage.removeItem(banKey);
    return false;
  }

  private createFormGroup(): FormGroup {
    return this.fb.group({
      codeDigits: this.fb.array(
        Array(this.configData.type === CodeVerificationType.TwoFA ? 4 : 6)
          .fill(null)
          .map(() => this.fb.control('', [Validators.required, Validators.pattern(REGEX.digit)])),
      ),
    });
  }

  private focusOnFirstInput(): void {
    const firstInput = this.inputs()[0] as ElementRef;
    firstInput.nativeElement.focus();
  }

  private allowOnlyDigits(value: string, index: number): void {
    const validDigitArray = REGEX.digit.exec(value);
    this.codeDigits[index].setValue(validDigitArray ? validDigitArray[0] : '');
  }

  private replaceCodeDigitIfFilled(value: string, index: number, newValue: string): void {
    if (value.length === 2) {
      this.codeDigits[index].setValue(newValue);
    }
  }

  private autoMoveToNextInput(input: HTMLInputElement, index: number): void {
    if (input.value.length > 0 && index < this.codeDigits.length - 1) {
      const nextInput = input.nextElementSibling as HTMLInputElement;
      nextInput?.focus();
    }
  }

  private startTimer(): void {
    this.intervalRef = interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.timerValue.update((v) => v - 1);
        if (this.timerValue() === 0) {
          this.canResend.set(true);
          this.intervalRef?.unsubscribe();
        }
      });
  }

  @HostListener('document:keydown', ['$event'])
  private handleNext(event: KeyboardEvent): void {
    const activeElement = this.document.activeElement;
    const isCodeInputFocused = Boolean(
      this.inputs().find((input) => (input as ElementRef).nativeElement === activeElement),
    );

    if (event.key === 'ArrowRight' && isCodeInputFocused) {
      const nextInput = activeElement!.nextElementSibling as HTMLInputElement;
      nextInput?.focus();
    }
    if (event.key === 'ArrowLeft' && isCodeInputFocused) {
      const previousInput = activeElement!.previousElementSibling as HTMLInputElement;
      previousInput?.focus();
    }
  }
}
