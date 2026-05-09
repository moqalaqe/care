import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SVG } from '@core/consts/SVGs';

@Component({
  selector: 'mdcr-sign-up-facility-header',
  templateUrl: './sign-up-facility-header.component.html',
  styleUrl: './sign-up-facility-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpFacilityHeaderComponent {
  public readonly SVG = SVG;
}
