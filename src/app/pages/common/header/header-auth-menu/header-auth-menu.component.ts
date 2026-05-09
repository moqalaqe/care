import { ChangeDetectionStrategy, Component, ElementRef, HostListener, signal, viewChild } from '@angular/core';

import { APPLICATION_ROUTES } from '@core/consts/routes';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { SVG } from '@core/consts/SVGs';
import { ButtonComponent } from '@shared/components/button/button.component';
import { SignOutModalComponent } from '@shared/modals/sign-out-modal/sign-out-modal.component';

@Component({
  selector: 'mdcr-header-auth-menu',
  imports: [ButtonComponent, SignOutModalComponent],
  templateUrl: './header-auth-menu.component.html',
  styleUrl: './header-auth-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderAuthMenuComponent {
  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly APPLICATION_ROUTES = APPLICATION_ROUTES;
  public readonly SVG = SVG;

  public readonly isMenuOpened = signal(false);
  public readonly isModalOpened = signal(false);

  public readonly menuRef = viewChild<ElementRef<HTMLDivElement>>('menu');

  @HostListener('document:keydown.escape')
  public onEsc(): void {
    if (this.isMenuOpened()) this.closeMenu();
  }

  @HostListener('document:click', ['$event'])
  public onClickOutside(event: Event): void {
    this.closeMenuIfClickedOutside(event.target as Node);
  }

  public openModal(): void {
    this.isModalOpened.set(true);
  }

  public closeModal(): void {
    this.isModalOpened.set(false);
  }

  public toggleMenu(): void {
    this.isMenuOpened.set(!this.isMenuOpened());

    if (!this.isMenuOpened() && this.menuRef()?.nativeElement) {
      this.menuRef()?.nativeElement.focus();
    }
  }

  public closeMenu(): void {
    this.isMenuOpened.set(false);
  }

  private closeMenuIfClickedOutside(target: Node): void {
    if (this.isMenuOpened() && this.menuRef() && !this.menuRef()?.nativeElement.contains(target)) {
      this.closeMenu();
    }
  }
}
