import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { SVG } from '@core/consts/SVGs';
import { IS_DESKTOP } from '@core/tokens/tokens';

@Component({
  selector: 'mdcr-sign-up-facility-progress-bar',
  templateUrl: './sign-up-facility-progress-bar.component.html',
  styleUrl: './sign-up-facility-progress-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpFacilityProgressBarComponent {
  public readonly isDesktop = inject(IS_DESKTOP);

  public readonly SVG = SVG;

  public readonly stage = input<number>(1);
}
