import { ChangeDetectionStrategy, Component, DOCUMENT, inject, OnInit, signal } from '@angular/core';

import { CAROUSEL_UNIT_STYLES, CAROUSEL_UNITS_GAP } from '@shared/components/carousel/carousel.consts';
import { IS_MOBILE, IS_TABLET } from '@core/tokens/tokens';

import { CarouselComponent } from '../../../../shared/components/carousel/carousel.component';
import { DEFAULT_STEP_UNIT_WIDTH, STEPS_CAROUSEL_CONTENT } from './how-it-works.consts';

@Component({
  selector: 'mdcr-how-it-works',
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CarouselComponent],
})
export class HowItWorksComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly isMobile = inject(IS_MOBILE);
  private readonly isTablet = inject(IS_TABLET);

  public readonly wrapperWidth = signal(0);
  public readonly unitWidth = signal(0);
  public readonly STEPS_CAROUSEL_CONTENT = STEPS_CAROUSEL_CONTENT;
  public readonly UNIT_STYLES = CAROUSEL_UNIT_STYLES;

  public ngOnInit(): void {
    this.setUnitWidth();
    if (this.isMobile || this.isTablet) {
      this.wrapperWidth.set(this.unitWidth());
    } else {
      this.wrapperWidth.set(this.unitWidth() * 3 + CAROUSEL_UNITS_GAP * 2);
    }
  }

  private setUnitWidth(): void {
    const width = this.document.documentElement.clientWidth;
    switch (true) {
      case this.isMobile: {
        this.unitWidth.set(width - 32);
        break;
      }
      case this.isTablet: {
        this.unitWidth.set(width - 64);
        break;
      }
      case width / 3 < DEFAULT_STEP_UNIT_WIDTH: {
        this.unitWidth.set(DEFAULT_STEP_UNIT_WIDTH - 100);
        break;
      }
      default: {
        this.unitWidth.set(DEFAULT_STEP_UNIT_WIDTH);
      }
    }
  }
}
