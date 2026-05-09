import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SVG } from '@core/consts/SVGs';

@Component({
  selector: 'mdcr-sign-up-header',
  templateUrl: './sign-up-header.component.html',
  styleUrl: './sign-up-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpHeaderComponent {
  public readonly SVG = SVG;
}
