import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { SVG } from '@core/consts/SVGs';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { ButtonComponent } from '@shared/components/button/button.component';
import { FacilityWithPicture } from '@core/models/facility.model';

@Component({
  selector: 'mdcr-healthcare-facility-card',
  imports: [ButtonComponent],
  templateUrl: './healthcare-facility.component.html',
  styleUrl: './healthcare-facility.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthcareFacilityComponent {
  public readonly facilityWithPicture = input.required<FacilityWithPicture>();

  public readonly SVG = SVG;
  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public readonly googleMapsLink = computed(
    () => `https://www.google.com/maps/search/?api=1&query=${this.facilityWithPicture().street}`,
  );
}
