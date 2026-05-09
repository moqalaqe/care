import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { SVG } from '@core/consts/SVGs';

import { HealthcareFacility } from '../models/healthcare-facility.model';

@Component({
  selector: 'mdcr-healthcare-facility-card',
  templateUrl: './healthcare-facility-card.component.html',
  styleUrl: './healthcare-facility-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthcareFacilityCardComponent {
  public readonly healthcareFacility = input.required<HealthcareFacility>();

  public readonly SVG = SVG;
}
