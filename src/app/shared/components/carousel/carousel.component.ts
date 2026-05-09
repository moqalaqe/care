import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { animate, AnimationBuilder, AnimationPlayer, style } from '@angular/animations';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { interval, Subject, takeUntil } from 'rxjs';

import { SVG } from '@core/consts/SVGs';
import { IS_DESKTOP } from '@core/tokens/tokens';

import { ButtonComponent } from '../button/button.component';
import { BUTTON_STYLES } from '../button/button.consts';
import { CAROUSEL_UNIT_STYLES, CAROUSEL_UNITS_GAP, IMMEDIATE_TIMING, PLAY_TIMING } from './carousel.consts';
import { StepUnitComponent } from './step-unit/step-unit.component';
import { AdjustUnitsToShowModel, UnitInfo } from './carousel.model';
import { CardUnitComponent } from './card-unit/card-unit.component';
import { checkIfRemoveFirst, getAdjustedUnitsToShow } from './carousel.utils';

@Component({
  selector: 'mdcr-carousel',
  imports: [ButtonComponent, StepUnitComponent, CardUnitComponent],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CarouselComponent implements OnInit {
  private readonly builder = inject(AnimationBuilder);
  private readonly destroyRef = inject(DestroyRef);
  private readonly elementRef = inject(ElementRef);
  private readonly isDesktop = inject(IS_DESKTOP);

  public readonly unitsContent = input.required<UnitInfo[]>();
  public readonly unitType = input.required<string>();
  public readonly autoPlayDelay = input.required<number>();
  public readonly unitWidth = input<number>(400);
  public readonly wrapperWidth = input<number>(1400);

  public readonly SVG = SVG;
  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly UNIT_STYLES = CAROUSEL_UNIT_STYLES;

  public readonly unitsToShow = signal<UnitInfo[]>([]);
  public readonly currentSlide = signal<number>(0);

  private readonly carousel = viewChild<ElementRef>('carousel');
  private readonly transitionStep = computed(() => this.unitWidth() + CAROUSEL_UNITS_GAP);
  private readonly stopAutoPlaySubject = new Subject<void>();

  private player!: AnimationPlayer;
  private currentOffset = 0;
  private previewNumber!: number;
  private autoPlayDisabled = false;

  public ngOnInit(): void {
    this.initializeFields();

    interval(this.autoPlayDelay())
      .pipe(takeUntil(this.stopAutoPlaySubject), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.next(false));
  }

  public next(manualNext: boolean): void {
    if (this.currentSlide() + this.previewNumber === this.unitsToShow().length - 1) {
      const adjustUnitsToShowParams = <AdjustUnitsToShowModel>{
        unitsToShow: this.unitsToShow(),
        unitType: this.unitType(),
        moveToNext: true,
        initialContentLength: this.unitsContent().length,
        isDesktop: this.isDesktop,
        currentOffset: this.currentOffset,
        transitionStep: this.transitionStep(),
      };
      this.unitsToShow.set(getAdjustedUnitsToShow(adjustUnitsToShowParams));

      if (checkIfRemoveFirst(this.currentOffset, this.transitionStep())) {
        this.currentSlide.set(this.currentSlide() - 1);
        this.playTransition(IMMEDIATE_TIMING, -this.transitionStep());
      }
    }

    this.currentSlide.set(this.currentSlide() + 1);
    this.playTransition(PLAY_TIMING, this.transitionStep());

    if (manualNext && !this.autoPlayDisabled) {
      this.stopAutoPlaySubject.next();
      this.autoPlayDisabled = true;
    }
  }

  public prev(): void {
    if (this.currentSlide() - this.previewNumber === 0) {
      const adjustUnitsToShowParams = <AdjustUnitsToShowModel>{
        unitsToShow: this.unitsToShow(),
        unitType: this.unitType(),
        moveToNext: false,
        initialContentLength: this.unitsContent().length,
        isDesktop: this.isDesktop,
        currentOffset: this.currentOffset,
        transitionStep: this.transitionStep(),
      };
      this.unitsToShow.set(getAdjustedUnitsToShow(adjustUnitsToShowParams));

      this.currentSlide.set(this.currentSlide() + 1);
      this.playTransition(IMMEDIATE_TIMING, this.transitionStep());
    }

    this.currentSlide.set(this.currentSlide() - 1);
    this.playTransition(PLAY_TIMING, -this.transitionStep());

    if (!this.autoPlayDisabled) {
      this.stopAutoPlaySubject.next();
      this.autoPlayDisabled = true;
    }
  }

  private playTransition(time: string, moveBy: number): void {
    this.currentOffset = this.currentOffset + moveBy;
    const animation = this.builder.build([animate(time, style({ transform: `translateX(-${this.currentOffset}px)` }))]);
    this.player = animation.create(this.carousel()?.nativeElement);
    this.player.play();
  }

  private initializeFields(): void {
    this.elementRef.nativeElement.style.setProperty('--wrapper-width', `${this.wrapperWidth()}px`);

    this.setUnitsToShow();
    this.setInitialPosition();
  }

  private setUnitsToShow(): void {
    switch (this.unitType()) {
      case CAROUSEL_UNIT_STYLES.step: {
        const units = this.unitsContent();
        const unitsToSet = this.isDesktop ? [units.at(-1)!, ...units, units[0]] : Array.from(units);

        this.unitsToShow.set(unitsToSet);
        break;
      }
      case CAROUSEL_UNIT_STYLES.card: {
        this.unitsToShow.set(Array.from(this.unitsContent()));
      }
    }
  }

  private setInitialPosition(): void {
    switch (this.unitType()) {
      case CAROUSEL_UNIT_STYLES.step: {
        this.previewNumber = this.isDesktop ? 1 : 0;
        this.currentSlide.set(this.isDesktop ? 1 : 0);

        break;
      }
      case CAROUSEL_UNIT_STYLES.card: {
        const leftSpace = Math.floor(this.wrapperWidth() / 2) - Math.floor(this.unitWidth() / 2);
        this.previewNumber = Math.ceil(leftSpace / (this.unitWidth() + CAROUSEL_UNITS_GAP));
        this.currentSlide.set(this.previewNumber);

        const moveBy = (this.unitWidth() + CAROUSEL_UNITS_GAP) * this.previewNumber - leftSpace;
        this.playTransition(IMMEDIATE_TIMING, moveBy);
      }
    }
  }
}
