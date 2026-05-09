import { ChangeDetectionStrategy, Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { switchMap, tap, timer } from 'rxjs';
import { WA_SESSION_STORAGE } from '@ng-web-apis/common';

import { REGEX } from '@core/consts/RegExp';
import { InputComponent } from '@shared/components/input/input.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { SVG } from '@core/consts/SVGs';
import { SessionTimeoutPopupComponent } from '@shared/components/session-timeout-popup/session-timeout-popup.component';
import { UserStateService } from '@core/services/authApiService/user-state-service.service';
import { PhoneVerificationService } from '@shared/services/phone-verification.service';

interface LockoutState {
  lockoutUntil: number;
}

const RESTRICT_TIME = 30 * 60 * 1000;

@Component({
  selector: 'mdcr-sign-in',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    SessionTimeoutPopupComponent,
    RouterLink,
    ButtonComponent,
  ],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SigninComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly phoneVerificationService = inject(PhoneVerificationService);
  private readonly sessionStorage = inject(WA_SESSION_STORAGE);
  private readonly userStateService = inject(UserStateService);

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly SVG = SVG;

  public readonly showPassword = signal(false);
  public readonly showIncorrectPassword = signal(false);
  public readonly failedAttemptsCount = signal(0);
  public readonly showSessionTimeoutModal = signal(false);

  public signinForm: FormGroup;

  constructor() {
    this.signinForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.pattern(REGEX.email)]],
      password: ['', Validators.required],
    });
  }
  public ngOnInit(): void {
    this.checkLockoutState();
  }

  public togglePasswordVisibility(): void {
    this.showPassword.update((currentValue) => !currentValue);
  }

  public onSubmit(): void {
    if (!this.signinForm.valid) {
      this.markAllFieldsAsTouched();
      return;
    }

    const { email, password } = this.signinForm.value;

    this.userStateService
      .login({ email, password })
      .pipe(
        tap(() => {
          this.handleSuccessfulLogin();
        }),
        switchMap(() => this.phoneVerificationService.openPhoneVerificationDialog('/coming-soon')),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        error: () => {
          this.handleFailedLogin();
          this.showIncorrectPassword.set(true);
        },
      });
  }

  public onExtendSession(): void {
    this.showSessionTimeoutModal.set(false);
    this.failedAttemptsCount.set(0);
  }

  public onCancelSession(): void {
    this.showSessionTimeoutModal.set(false);
    this.router.navigate(['/']);
  }

  public goToHomepage(): void {
    this.router.navigate(['/']);
  }

  public goToRecoverPage(): void {
    this.router.navigate(['/recover']);
  }

  public signUp(event: Event): void {
    event.preventDefault();
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.signinForm.controls).forEach((key) => {
      this.signinForm.get(key)?.markAsTouched();
    });
  }

  private handleSuccessfulLogin(): void {
    this.showIncorrectPassword.set(false);
    this.failedAttemptsCount.set(0);
  }

  private handleFailedLogin(): void {
    this.showIncorrectPassword.set(true);
    this.failedAttemptsCount.update((currentCount) => currentCount + 1);

    if (this.shouldShowSessionTimeout()) {
      this.showSessionTimeoutModal.set(true);
      this.showIncorrectPassword.set(false);
      this.setLockoutState();
      return;
    }

    this.startPasswordErrorTimeout();
  }

  private shouldShowSessionTimeout(): boolean {
    return this.failedAttemptsCount() >= 3;
  }

  private startPasswordErrorTimeout(): void {
    timer(5000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.showIncorrectPassword.set(false);
      });
  }

  private setLockoutState(): void {
    const lockoutData: LockoutState = {
      lockoutUntil: Date.now() + RESTRICT_TIME,
    };

    this.sessionStorage.setItem('lockout', JSON.stringify(lockoutData));
  }

  private checkLockoutState(): void {
    const lockoutData = this.sessionStorage.getItem('lockout');
    if (!lockoutData) return;

    const lockoutState: LockoutState = JSON.parse(lockoutData);
    const isExpired = Date.now() > lockoutState.lockoutUntil;

    if (isExpired) {
      this.sessionStorage.removeItem('lockout');
      return;
    }

    this.showSessionTimeoutModal.set(true);
  }
}
