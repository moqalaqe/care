import { ChangeDetectionStrategy, Component, inject, signal, OnInit, ElementRef } from '@angular/core';
import { Router } from '@angular/router';

import { APPLICATION_ROUTES } from '@core/consts/routes';
import { SVG } from '@core/consts/SVGs';
import { IS_DESKTOP, IS_MOBILE, IS_TABLET } from '@core/tokens/tokens';
import { SignOutModalService } from '@shared/modals/sign-out-modal/services/sign-out-modal.service';
import { UserStateService } from '@core/services/authApiService/user-state-service.service';

import { NamedLogoComponent } from '../named-logo/named-logo.component';
import { ContactsComponent } from '../contacts/contacts.component';
import { HeaderActionContentComponent } from './header-action-content/header-action-content.component';
import { AgreementsLinksComponent } from '../agreements-links/agreements-links.component';

@Component({
  selector: 'mdcr-header',
  imports: [NamedLogoComponent, ContactsComponent, HeaderActionContentComponent, AgreementsLinksComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  public readonly isDesktop = inject(IS_DESKTOP);

  private readonly userStateService = inject(UserStateService);

  private readonly signOutModalService = inject(SignOutModalService);
  private readonly isTablet = inject(IS_TABLET);
  private readonly isMobile = inject(IS_MOBILE);
  private readonly router = inject(Router);
  private readonly elementRef = inject(ElementRef);

  public readonly isLogged = this.userStateService.isLoggedIn;

  public readonly SVG = SVG;

  public readonly showFlag = signal(false);

  public ngOnInit(): void {
    switch (true) {
      case this.isMobile: {
        this.elementRef.nativeElement.style.setProperty('--header-height', '56px');
        break;
      }
      case this.isTablet: {
        this.elementRef.nativeElement.style.setProperty('--header-height', '64px');
        break;
      }
      default: {
        this.elementRef.nativeElement.style.setProperty('--header-height', '93px');
      }
    }
  }

  public goToMainPage(): void {
    this.router.navigateByUrl(APPLICATION_ROUTES.root);
  }

  public setShowFlag(): void {
    this.showFlag.set(!this.showFlag());
  }

  public openModal(): void {
    this.signOutModalService.open();
  }
}
