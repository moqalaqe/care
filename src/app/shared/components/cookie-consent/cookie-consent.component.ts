import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';

import { SVG } from '@core/consts/SVGs';

const COOKIE_NAME = 'cookie_consent';

@Component({
  selector: 'mdcr-cookie-consent',
  templateUrl: './cookie-consent.component.html',
  styleUrl: './cookie-consent.component.scss',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CookieConsentComponent implements OnInit {
  private readonly document = inject(DOCUMENT);

  public readonly SVG = SVG;

  public readonly showModal = signal(false);

  public ngOnInit(): void {
    if (!this.hasConsentCookie()) {
      this.showModal.set(true);
    }
  }

  public doAllowCookies(option: string): void {
    this.setCookie(option);
    this.closeModal();
  }

  public closeModal(): void {
    this.showModal.set(false);
  }

  private setCookie(value: string): void {
    const expiryDate = new Date();
    expiryDate.setFullYear(expiryDate.getFullYear() + 1);
    this.document.cookie = `${COOKIE_NAME}=${value}; expires=${expiryDate.toUTCString()}; path=/; SameSite=Strict; Secure`;
  }

  private hasConsentCookie(): boolean {
    return this.document.cookie.split(';').some((cookie) => cookie.trim().startsWith(`${COOKIE_NAME}=`));
  }
}
