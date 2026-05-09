import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { SVG } from '@core/consts/SVGs';

import { Facility } from '../facility.model';

@Component({
  selector: 'mdcr-facility-table',
  imports: [],
  templateUrl: './facility-table.component.html',
  styleUrl: './facility-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FacilityTableComponent {
  public readonly SVG = SVG;
  public readonly facilityList = input<Facility[]>([]);

  public readonly isFacilityListEmpty = computed<boolean>(() => this.facilityList().length === 0);
}
