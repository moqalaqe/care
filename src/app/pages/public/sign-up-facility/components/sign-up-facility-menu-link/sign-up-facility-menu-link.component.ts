import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SVG } from '@core/consts/SVGs';
import { IS_DESKTOP } from '@core/tokens/tokens';

@Component({
  selector: 'mdcr-sign-up-facility-menu-link',
  imports: [RouterLink],
  templateUrl: './sign-up-facility-menu-link.component.html',
  styleUrl: './sign-up-facility-menu-link.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpFacilityMenuLinkComponent {
  public readonly isDesktop = inject(IS_DESKTOP);
  public readonly SVG = SVG;
}
