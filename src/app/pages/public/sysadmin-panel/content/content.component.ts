import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { SysadminKPIs } from '@core/models/sysadminDashboard.model';
import { SVG } from '@core/consts/SVGs';

import { DEFAULT_KPIS } from '../sysadmin-panel.const';
import { ListOfFacilitiesComponent } from './components/list-of-facilities/list-of-facilities.component';

@Component({
  selector: 'mdcr-sysadmin-content',
  imports: [RouterOutlet, ListOfFacilitiesComponent],
  templateUrl: './content.component.html',
  styleUrl: './content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SysadminContentComponent {
  public readonly kpis = input<SysadminKPIs>(DEFAULT_KPIS);
  public readonly SVG = SVG;
}
