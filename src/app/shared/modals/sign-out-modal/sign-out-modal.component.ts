import { Component, ChangeDetectionStrategy, output, input, inject } from '@angular/core';
import { Router } from '@angular/router';

import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { SVG } from '@core/consts/SVGs';
import { IS_DESKTOP } from '@core/tokens/tokens';
import { UserStateService } from '@core/services/authApiService/user-state-service.service';

@Component({
  selector: 'mdcr-sign-out-modal',
  imports: [ButtonComponent],
  templateUrl: './sign-out-modal.component.html',
  styleUrl: './sign-out-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignOutModalComponent {
  public readonly isDesktop = inject(IS_DESKTOP);

  private readonly router = inject(Router);
  private readonly userStateService = inject(UserStateService);

  public readonly isOpened = input(false);
  public readonly closeModal = output<void>();

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly SVG = SVG;

  public onCloseModal(): void {
    this.closeModal.emit();
  }

  public onSignOut(): void {
    this.userStateService.logout();
    this.onCloseModal();
    this.router.navigate(['/']);
  }

  public onOverlayClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal')) {
      this.onCloseModal();
    }
  }
}
