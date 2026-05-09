import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { WA_WINDOW } from '@ng-web-apis/common';

import { FooterComponent } from './footer.component';

const MOCK_WINDOW = {
  scrollTo: jest.fn(),
};

describe('FooterComponent', () => {
  let fixture: ComponentFixture<FooterComponent>;
  let component: FooterComponent;

  beforeEach(() => {
    TestBed.overrideComponent(FooterComponent, {
      set: {
        providers: [
          {
            provide: WA_WINDOW,
            useValue: MOCK_WINDOW,
          },
        ],
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
      },
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
  });

  it(`should call 'scrollToTheTop' method on click on logo`, () => {
    const scrollToTheTopSpy = jest.spyOn(component, 'scrollToTheTop');

    const logo = fixture.debugElement.query(By.css('mdcr-named-logo')).nativeElement;
    logo.click();

    expect(scrollToTheTopSpy).toHaveBeenCalled();
  });

  it(`should scroll to the top on 'scrollToTheTop' call`, () => {
    MOCK_WINDOW.scrollTo.mockClear();
    component.scrollToTheTop();
    expect(MOCK_WINDOW.scrollTo).toHaveBeenCalledTimes(1);
    expect(MOCK_WINDOW.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});
