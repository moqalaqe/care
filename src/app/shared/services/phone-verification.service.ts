import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';

import { filter, map, Observable, tap } from 'rxjs';

import { CodeVerificationComponent } from '@shared/components/code-verification/code-verification.component';
import { CodeVerificationResult } from '@shared/components/code-verification/code-verification.model';
import { DialogService } from '@shared/components/dialog/dialog.service';
import { CodeVerificationType } from '@shared/components/code-verification/code-verification.consts';
import { CodeVerificationModel } from '@shared/components/code-verification/code-verification.model';

const PHONE_VERIFICATION_CONFIG: CodeVerificationModel = {
  title: 'Authenticate Your Account',
  subtitle: `A message with a verification code has been sent to your phone number. Please, enter the attached 4-digit code to access account.`,
  type: CodeVerificationType.TwoFA,
  resendMessage: 'Resend code',
  delayResend: true,
};

@Injectable({ providedIn: 'root' })
export class PhoneVerificationService {
  private readonly dialogService = inject(DialogService);
  private readonly router = inject(Router);

  public openPhoneVerificationDialog(navigatedPage: string): Observable<void> {
    const dialogRef = this.dialogService.open<CodeVerificationResult>(CodeVerificationComponent, {
      data: PHONE_VERIFICATION_CONFIG,
    });

    return dialogRef.afterClosed.pipe(
      filter((result) => result.succeed),
      tap(() => {
        this.router.navigate([navigatedPage]);
      }),
      map(() => undefined),
    );
  }
}
