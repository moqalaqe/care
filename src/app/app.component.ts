import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { filter } from 'rxjs';

import { SignOutModalComponent } from '@shared/modals/sign-out-modal/sign-out-modal.component';
import { SignOutModalService } from '@shared/modals/sign-out-modal/services/sign-out-modal.service';

import { HeaderComponent } from './pages/common/header/header.component';
import { FooterComponent } from './pages/common/footer/footer.component';

@Component({
  selector: 'mdcr-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, SignOutModalComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  public readonly signOutModalService = inject(SignOutModalService);

  private readonly router = inject(Router);

  private readonly destroyRef = inject(DestroyRef);

  public readonly isHeaderAndFooterVisible = signal(true);

  public readonly title = 'MedCare';

  constructor() {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        const hideRoutes = ['/sign-up', '/sign-in', '/recover', '/sysadmin-panel'];
        const shouldHide = hideRoutes.some((route) => event.urlAfterRedirects.includes(route));

        this.isHeaderAndFooterVisible.set(!shouldHide);
      });
  }
}
