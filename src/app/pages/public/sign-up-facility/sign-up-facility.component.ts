import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';

import { IS_DESKTOP } from '@core/tokens/tokens';

import { SignUpFacilityHeaderComponent } from './components/sign-up-facility-header/sign-up-facility-header.component';
import { SignUpFacilityProgressBarComponent } from './components/sign-up-facility-progress-bar/sign-up-facility-progress-bar.component';
import { SignUpFooterComponent } from '../sign-up/components/sign-up-footer/sign-up-footer.component';
import { SignUpFacilityFormsComponent } from './components/sign-up-facility-forms/sign-up-facility-forms.component';
import { SignUpFacilityMenuLinkComponent } from './components/sign-up-facility-menu-link/sign-up-facility-menu-link.component';

@Component({
  selector: 'mdcr-sign-up-facility',
  imports: [
    SignUpFacilityHeaderComponent,
    SignUpFacilityProgressBarComponent,
    SignUpFooterComponent,
    SignUpFacilityFormsComponent,
    SignUpFacilityMenuLinkComponent,
  ],
  templateUrl: './sign-up-facility.component.html',
  styleUrl: './sign-up-facility.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpFacilityComponent {
  public readonly isDesktop = inject(IS_DESKTOP);
  public readonly stage = signal(1);

  public incrementStage(): void {
    this.stage.update((value) => value + 1);
  }

  public decrementStage(): void {
    this.stage.update((value) => value - 1);
  }
}
