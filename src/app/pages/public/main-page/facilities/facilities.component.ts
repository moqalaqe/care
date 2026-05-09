import { ChangeDetectionStrategy, Component, DOCUMENT, ElementRef, inject, OnInit, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { CAROUSEL_UNIT_STYLES, CAROUSEL_UNITS_GAP } from '@shared/components/carousel/carousel.consts';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { IS_MOBILE, IS_TABLET } from '@core/tokens/tokens';

import { CarouselComponent } from '../../../../shared/components/carousel/carousel.component';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
import { CardCarouselApiService } from '../facilities/services/card-carousel.service';
import { DEFAULT_UNIT_WIDTH } from './facilities.consts';

@Component({
  selector: 'mdcr-facilities',
  imports: [CarouselComponent, ButtonComponent],
  templateUrl: './facilities.component.html',
  styleUrl: './facilities.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FacilitiesComponent implements OnInit {
  private readonly elementRef = inject(ElementRef);
  private readonly document = inject(DOCUMENT);
  private readonly isMobile = inject(IS_MOBILE);
  private readonly isTablet = inject(IS_TABLET);
  private readonly cardCarouselApiService = inject(CardCarouselApiService);

  public readonly UNIT_STYLES = CAROUSEL_UNIT_STYLES;
  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public readonly windowWidth = signal(0);
  public readonly unitWidth = signal(DEFAULT_UNIT_WIDTH);

  public readonly cardsCarouselContent = toSignal(this.cardCarouselApiService.getCardCarouselData(), {
    initialValue: [],
  });

  public ngOnInit(): void {
    const width = this.document.documentElement.clientWidth;

    this.windowWidth.set(width);
    this.elementRef.nativeElement.style.setProperty('--button-wrapper-width', this.windowWidth());

    if (this.isMobile) {
      this.unitWidth.set(width - CAROUSEL_UNITS_GAP);
    } else if (this.isTablet) {
      this.unitWidth.set(458);
    }
  }
}
