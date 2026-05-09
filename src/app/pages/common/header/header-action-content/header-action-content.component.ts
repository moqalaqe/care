import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { IS_DESKTOP, IS_MOBILE } from '@core/tokens/tokens';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { APPLICATION_ROUTES } from '@core/consts/routes';
import { SignOutModalService } from '@shared/modals/sign-out-modal/services/sign-out-modal.service';
import { UserStateService } from '@core/services/authApiService/user-state-service.service';

import { HeaderAuthMenuComponent } from '../header-auth-menu/header-auth-menu.component';

@Component({
  selector: 'mdcr-header-action-content',
  imports: [ButtonComponent, RouterLink, HeaderAuthMenuComponent],
  templateUrl: './header-action-content.component.html',
  styleUrl: './header-action-content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderActionContentComponent {
  public readonly isDesktop = inject(IS_DESKTOP);
  public readonly isMobile = inject(IS_MOBILE);

  private readonly authService = inject(UserStateService);

  private readonly signOutModalService = inject(SignOutModalService);

  public readonly isLogged = this.authService.isLoggedIn;

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly APPLICATION_ROUTES = APPLICATION_ROUTES;

  public openModal(): void {
    this.signOutModalService.open();
  }

  public closeModal(): void {
    this.signOutModalService.close();
  }
}
