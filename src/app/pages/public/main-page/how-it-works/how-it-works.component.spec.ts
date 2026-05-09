import { Component, DOCUMENT, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CAROUSEL_UNITS_GAP } from '@shared/components/carousel/carousel.consts';
import { UnitInfo } from '@shared/components/carousel/carousel.model';
import { MOCK_DOCUMENT } from '@shared/mocks/common.mock';
import { IS_MOBILE, IS_TABLET } from '@core/tokens/tokens';

import { HowItWorksComponent } from './how-it-works.component';

@Component({
  selector: 'mdcr-carousel',
  template: '',
})
export class MockCarouselComponent {
  public readonly unitsContent = input.required<UnitInfo[]>();
  public readonly unitType = input.required<string>();
  public readonly autoPlayDelay = input.required<number>();
  public readonly unitWidth = input<number>(400);
  public readonly wrapperWidth = input<number>(1400);
}

describe('HowItWorksComponent', () => {
  let fixture: ComponentFixture<HowItWorksComponent>;
  let component: HowItWorksComponent;

  beforeEach(() => {
    TestBed.overrideComponent(HowItWorksComponent, {
      set: {
        imports: [MockCarouselComponent],
        providers: [
          {
            provide: DOCUMENT,
            useValue: MOCK_DOCUMENT,
          },
        ],
      },
    }).compileComponents();
  });

  it('should call set unitWidth and wrapperWidth on init: large desktop', () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: false });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    fixture = TestBed.createComponent(HowItWorksComponent);
    component = fixture.componentInstance;

    Object.defineProperty(MOCK_DOCUMENT.documentElement, 'clientWidth', {
      value: 1440,
      writable: true,
    });
    component.ngOnInit();

    const EXPECTED_UNIT_WIDTH = 465;
    const EXPECTED_WRAPPER_WIDTH = EXPECTED_UNIT_WIDTH * 3 + CAROUSEL_UNITS_GAP * 2;

    expect(component.unitWidth()).toEqual(EXPECTED_UNIT_WIDTH);
    expect(component.wrapperWidth()).toEqual(EXPECTED_WRAPPER_WIDTH);
  });

  it('should call set unitWidth and wrapperWidth on init: small desktop', () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: false });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    fixture = TestBed.createComponent(HowItWorksComponent);
    component = fixture.componentInstance;

    Object.defineProperty(MOCK_DOCUMENT.documentElement, 'clientWidth', {
      value: 1000,
      writable: true,
    });
    component.ngOnInit();

    const EXPECTED_UNIT_WIDTH = 365;
    const EXPECTED_WRAPPER_WIDTH = EXPECTED_UNIT_WIDTH * 3 + CAROUSEL_UNITS_GAP * 2;

    expect(component.unitWidth()).toEqual(EXPECTED_UNIT_WIDTH);
    expect(component.wrapperWidth()).toEqual(EXPECTED_WRAPPER_WIDTH);
  });

  it('should call set unitWidth and wrapperWidth on init: tablet', () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: false });
    TestBed.overrideProvider(IS_TABLET, { useValue: true });
    fixture = TestBed.createComponent(HowItWorksComponent);
    component = fixture.componentInstance;

    Object.defineProperty(MOCK_DOCUMENT.documentElement, 'clientWidth', {
      value: 700,
      writable: true,
    });
    component.ngOnInit();

    const EXPECTED_UNIT_WIDTH = MOCK_DOCUMENT.documentElement.clientWidth - 64;
    const EXPECTED_WRAPPER_WIDTH = EXPECTED_UNIT_WIDTH;

    expect(component.unitWidth()).toEqual(EXPECTED_UNIT_WIDTH);
    expect(component.wrapperWidth()).toEqual(EXPECTED_WRAPPER_WIDTH);
  });

  it('should call set unitWidth and wrapperWidth on init: mobile', () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: true });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    fixture = TestBed.createComponent(HowItWorksComponent);
    component = fixture.componentInstance;

    Object.defineProperty(MOCK_DOCUMENT.documentElement, 'clientWidth', {
      value: 400,
      writable: true,
    });
    component.ngOnInit();

    const EXPECTED_UNIT_WIDTH = MOCK_DOCUMENT.documentElement.clientWidth - 32;
    const EXPECTED_WRAPPER_WIDTH = EXPECTED_UNIT_WIDTH;

    expect(component.unitWidth()).toEqual(EXPECTED_UNIT_WIDTH);
    expect(component.wrapperWidth()).toEqual(EXPECTED_WRAPPER_WIDTH);
  });
});
