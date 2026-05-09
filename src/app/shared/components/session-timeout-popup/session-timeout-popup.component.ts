import { Component, OnInit, OnDestroy, output, ChangeDetectionStrategy } from '@angular/core';

import { SVG } from '@core/consts/SVGs';

import { ButtonComponent } from '../button/button.component';
import { BUTTON_STYLES } from '../button/button.consts';

@Component({
  selector: 'mdcr-session-timeout-popup',
  templateUrl: './session-timeout-popup.component.html',
  styleUrl: './session-timeout-popup.component.scss',
  imports: [ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SessionTimeoutPopupComponent implements OnInit, OnDestroy {
  public readonly extendSession = output<void>();
  public readonly cancelSession = output<void>();
  public readonly contactSupport = output<void>();

  public readonly MAX_ATTEMPTS = 3;
  public readonly WAIT_TIME_MINUTES = 30;
  public readonly SVG = SVG;
  public readonly BUTTON_STYLES = BUTTON_STYLES;

  private readonly COUNTDOWN = 60 * 1000;

  private remainingTime = 0;
  private intervalId?: ReturnType<typeof setTimeout>;

  public ngOnInit(): void {
    this.startCountdown();
  }

  public ngOnDestroy(): void {
    clearInterval(this.intervalId);
  }

  public onExtend(): void {
    clearInterval(this.intervalId);
    this.extendSession.emit();
  }

  public onCancel(): void {
    clearInterval(this.intervalId);
    this.cancelSession.emit();
  }

  public onContactSupport(): void {
    clearInterval(this.intervalId);
    this.contactSupport.emit();
  }

  public onOverlayClick(event: Event): void {
    if (event.target === event.currentTarget) {
      this.onCancel();
    }
  }

  private startCountdown(): void {
    this.remainingTime = Math.floor(this.COUNTDOWN / 1000);

    this.intervalId = setInterval(() => {
      this.remainingTime--;

      if (this.remainingTime <= 0) {
        this.onCancel();
      }
    }, 1000);
  }
}
