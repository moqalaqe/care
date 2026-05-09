import { Component, ChangeDetectionStrategy, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';

import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { ButtonComponent } from '@shared/components/button/button.component';
import { SysadminDashboardDto } from '@core/models/sysadminDashboard.model';
import { UserStateService } from '@core/services/authApiService/user-state-service.service';
import { APPLICATION_ROUTES } from '@core/consts/routes';

import { DEFAULT_DASHBOARD_SETTINGS, DEFAULT_AVATAR_URL } from '../sysadmin-panel.const';

@Component({
  selector: 'mdcr-sysadmin-header',
  imports: [ButtonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SysadminHeaderComponent {
  private readonly router = inject(Router);
  private readonly userState = inject(UserStateService);

  public readonly dashboard = input<SysadminDashboardDto>(DEFAULT_DASHBOARD_SETTINGS);
  public readonly avatarUrl = input<string>(DEFAULT_AVATAR_URL);
  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public readonly isMenuOpened = signal(false);

  public goToHomepage(): void {
    this.userState.logout();
    this.router.navigateByUrl(APPLICATION_ROUTES.root, { replaceUrl: true });
  }

  public toggleMenu(): void {
    this.isMenuOpened.update((isOpened) => !isOpened);
  }
}
