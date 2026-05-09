import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SVG } from '@core/consts/SVGs';

@Component({
  selector: 'mdcr-named-logo',
  templateUrl: './named-logo.component.html',
  styleUrl: './named-logo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NamedLogoComponent {
  public readonly logoTitle = 'MedCare';
  public readonly SVG = SVG;
}
