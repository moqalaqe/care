import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { Router } from '@angular/router';

import { APPLICATION_ROUTES } from '@core/consts/routes';
import { SVG } from '@core/consts/SVGs';

@Component({
  selector: 'mdcr-sysadmin-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SysadminSidebarComponent {
  private readonly router = inject(Router);

  public readonly isCollapsed = signal(false);
  public readonly LOGO_TITLE = 'MedCare';
  public readonly SVG = SVG;

  public toggle(): void {
    this.isCollapsed.update((isCollapsed) => !isCollapsed);
  }

  public handleWrapperClick(): void {
    if (this.isCollapsed()) {
      this.toggle();
    }
  }

  public handleLogoClick(event: Event): void {
    event.stopPropagation();
    this.goToMainPage();
  }

  public goToMainPage(): void {
    this.router.navigateByUrl(APPLICATION_ROUTES.root);
  }
}
