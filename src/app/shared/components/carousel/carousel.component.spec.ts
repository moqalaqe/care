import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentRef, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { By } from '@angular/platform-browser';
import { AnimationBuilder } from '@angular/animations';

import { IS_DESKTOP } from '@core/tokens/tokens';

import { CarouselComponent } from './carousel.component';
import { CAROUSEL_UNIT_STYLES } from './carousel.consts';
import * as carouselUtils from './carousel.utils';
import { MOCK_STEP_UNITS_DESKTOP, MOCK_UNITS } from './carousel.mock';

const MOCK_PLAY = {
  play: jest.fn(),
};

const MOCK_ANIMATION = {
  create: jest.fn().mockReturnValue(MOCK_PLAY),
};

const MOCK_ANIMATION_BUILDER = {
  build: jest.fn().mockReturnValue(MOCK_ANIMATION),
};

describe('CarouselComponent', () => {
  let fixture: ComponentFixture<CarouselComponent>;
  let componentRef: ComponentRef<CarouselComponent>;

  beforeEach(() => {
    TestBed.overrideComponent(CarouselComponent, {
      set: {
        providers: [
          {
            provide: AnimationBuilder,
            useValue: MOCK_ANIMATION_BUILDER,
          },
        ],
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
      },
    }).compileComponents();
  });

  it('should show mdcr-step-unit components for step-units', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;

    componentRef.setInput('unitsContent', MOCK_UNITS);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);
    fixture.detectChanges();

    const stepUnits = fixture.debugElement.queryAll(By.css('mdcr-step-unit'));
    expect(stepUnits.length).toBeGreaterThanOrEqual(MOCK_UNITS.length);
  });

  it('should show mdcr-card-unit components for card-units', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;

    componentRef.setInput('unitsContent', MOCK_UNITS);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.card);
    fixture.detectChanges();

    const cardUnits = fixture.debugElement.queryAll(By.css('mdcr-card-unit'));
    expect(cardUnits.length).toBeGreaterThanOrEqual(MOCK_UNITS.length);
  });

  it(`should call next() on click on 'right' button`, () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_UNITS);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);

    const nextSpy = jest.spyOn(component, 'next');

    const nextButton = fixture.debugElement.query(By.css('[data-btn="carousel-next"]'));
    nextButton.triggerEventHandler('buttonClick');

    expect(nextSpy).toHaveBeenCalledWith(true);
  });

  it(`should call prev() on click on 'left' button`, () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_UNITS);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);

    const prevSpy = jest.spyOn(component, 'prev');

    const prevButton = fixture.debugElement.query(By.css('[data-btn="carousel-prev"]'));
    prevButton.triggerEventHandler('buttonClick');

    expect(prevSpy).toHaveBeenCalled();
  });

  it('should initialize fields on init: step mode, desktop', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_UNITS);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);
    componentRef.setInput('wrapperWidth', 1280);
    component.ngOnInit();

    expect(component.unitsToShow().length).toEqual(component.unitsContent().length + 2);
    expect(component.currentSlide()).toEqual(1);
  });

  it('should initialize fields on init: step mode, tablet/mobile', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: false });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_UNITS);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);
    componentRef.setInput('wrapperWidth', 400);
    component.ngOnInit();

    expect(component.unitsToShow().length).toEqual(component.unitsContent().length);
    expect(component.currentSlide()).toEqual(0);
  });

  it('should initialize fields on init: card mode, desktop/tablet', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_UNITS);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.card);
    componentRef.setInput('wrapperWidth', 1280);
    component.ngOnInit();

    expect(component.unitsToShow().length).toEqual(component.unitsContent().length);
  });

  it('should initialize fields on init: card mode, mobile', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: false });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_UNITS);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.card);
    componentRef.setInput('wrapperWidth', 400);
    component.ngOnInit();

    expect(component.unitsToShow().length).toEqual(component.unitsContent().length);
    expect(component.currentSlide()).toEqual(0);
  });

  it('should change current slide on next()', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_STEP_UNITS_DESKTOP);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);
    componentRef.setInput('wrapperWidth', 1280);
    component.ngOnInit();

    const currentSlide = component.currentSlide();
    component.next(false);

    expect(component.currentSlide()).toEqual(currentSlide + 1);
  });

  it('should change current slide on prev()', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_STEP_UNITS_DESKTOP);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);
    componentRef.setInput('wrapperWidth', 1280);
    component.ngOnInit();
    component.currentSlide.set(component.unitsToShow().length - 2);

    const currentSlide = component.currentSlide();
    component.prev();

    expect(component.currentSlide()).toEqual(currentSlide - 1);
  });

  it('should adjust unitsToShow on next() when next unit is the last', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: false });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_STEP_UNITS_DESKTOP);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);
    componentRef.setInput('wrapperWidth', 1280);

    const getAdjustedUnitsToShowSpy = jest.spyOn(carouselUtils, 'getAdjustedUnitsToShow');
    const checkIfRemoveFirstSpy = jest.spyOn(carouselUtils, 'checkIfRemoveFirst');
    component.ngOnInit();
    component.currentSlide.set(component.unitsToShow().length - 1);

    component.next(false);
    expect(getAdjustedUnitsToShowSpy).toHaveBeenCalled();
    expect(checkIfRemoveFirstSpy).toHaveBeenCalled();
  });

  it('should adjust unitsToShow on prev() when next unit is the last', () => {
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(CarouselComponent);
    componentRef = fixture.componentRef;
    const component = fixture.componentInstance;

    componentRef.setInput('unitsContent', MOCK_STEP_UNITS_DESKTOP);
    componentRef.setInput('autoPlayDelay', 3000);
    componentRef.setInput('unitType', CAROUSEL_UNIT_STYLES.step);
    componentRef.setInput('wrapperWidth', 1280);

    const getAdjustedUnitsToShowSpy = jest.spyOn(carouselUtils, 'getAdjustedUnitsToShow');

    component.ngOnInit();

    const currentSlide = component.currentSlide();
    component.prev();

    expect(getAdjustedUnitsToShowSpy).toHaveBeenCalled();
    expect(component.currentSlide()).toEqual(currentSlide);
  });
});
