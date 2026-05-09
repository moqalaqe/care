import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SVG } from '@core/consts/SVGs';

@Component({
  selector: 'mdcr-not-found',
  imports: [CommonModule],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotFoundComponent {
  public readonly isVisible = input<boolean>(false);
  public readonly title = input.required<string>();
  public readonly subtitle = input.required<string>();

  public readonly SVG = SVG;
}
