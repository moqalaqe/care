import { ChangeDetectionStrategy, Component } from '@angular/core';

import { SVG } from '@core/consts/SVGs';
import { CookieConsentComponent } from '@shared/components/cookie-consent/cookie-consent.component';

@Component({
  selector: 'mdcr-hero',
  imports: [CookieConsentComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent {
  public readonly SVG = SVG;
}
