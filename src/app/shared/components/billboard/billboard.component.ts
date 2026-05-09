import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { Location } from '@angular/common';

import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { SVG } from '@core/consts/SVGs';

@Component({
  selector: 'mdcr-billboard',
  imports: [ButtonComponent],
  templateUrl: './billboard.component.html',
  styleUrl: './billboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillboardComponent {
  private readonly location = inject(Location);

  public readonly title = input.required<string>();
  public readonly subtitle = input.required<string>();
  public readonly updatedTime = input<string | undefined>();
  public readonly buttonMessage = input<string>('Back to Homepage');

  public readonly BUTTON_STYLES = BUTTON_STYLES;

  protected readonly SVG = SVG;

  public goBack(): void {
    this.location.back();
  }
}
