import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';

import { APPLICATION_ROUTES } from '@core/consts/routes';
import { IS_DESKTOP, IS_MOBILE, IS_TABLET } from '@core/tokens/tokens';
import { MOCK_ROUTER } from '@shared/mocks/common.mock';

import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(() => {
    TestBed.overrideComponent(HeaderComponent, {
      set: {
        providers: [
          {
            provide: Router,
            useValue: MOCK_ROUTER,
          },
        ],
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
      },
    }).compileComponents();
  });

  it(`should call 'goToMainPage' method on click on logo`, () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: false });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(HeaderComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const goToMainPageSpy = jest.spyOn(component, 'goToMainPage');

    const logo = fixture.debugElement.query(By.css('mdcr-named-logo')).nativeElement;
    logo.click();

    expect(goToMainPageSpy).toHaveBeenCalled();
  });

  it(`should scroll to anchor on 'goToMainPage' call`, () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: false });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(HeaderComponent);
    const component = fixture.componentInstance;

    MOCK_ROUTER.navigateByUrl.mockClear();
    component.goToMainPage();
    expect(MOCK_ROUTER.navigateByUrl).toHaveBeenCalledTimes(1);
    expect(MOCK_ROUTER.navigateByUrl).toHaveBeenCalledWith(APPLICATION_ROUTES.root);
  });

  it('should not have menu and show action content for desktop', () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: false });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    TestBed.overrideProvider(IS_DESKTOP, { useValue: true });
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();

    const actionContent = fixture.debugElement.query(By.css('[data-id="header-explicit-action-content"]'));
    const menu = fixture.debugElement.query(By.css('.header-menu'));
    expect(actionContent).toBeTruthy();
    expect(menu).toBeFalsy();
  });

  it(`should have menu and don't show action content for tablet/mobile`, () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: false });
    TestBed.overrideProvider(IS_TABLET, { useValue: true });
    TestBed.overrideProvider(IS_DESKTOP, { useValue: false });
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();

    const actionContent = fixture.debugElement.query(By.css('[data-id="header-explicit-action-content"]'));
    const menu = fixture.debugElement.query(By.css('.header-menu'));
    expect(actionContent).toBeFalsy();
    expect(menu).toBeTruthy();
  });

  it(`should call 'setShowFlag' on click on menu icon`, () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: true });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    TestBed.overrideProvider(IS_DESKTOP, { useValue: false });
    fixture = TestBed.createComponent(HeaderComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const setShowFlagSpy = jest.spyOn(component, 'setShowFlag');

    const menuIcon = fixture.debugElement.query(By.css('[data-img="header-menu"]')).nativeElement;
    menuIcon.click();

    expect(setShowFlagSpy).toHaveBeenCalled();
  });

  it(`should set show flag on 'setShowFlag' call`, () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: true });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    TestBed.overrideProvider(IS_DESKTOP, { useValue: false });
    fixture = TestBed.createComponent(HeaderComponent);
    const component = fixture.componentInstance;

    const initialShowFlagValue = component.showFlag();
    component.setShowFlag();
    expect(component.showFlag()).toEqual(!initialShowFlagValue);
  });

  it(`should show menu icon when show flag is false`, () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: true });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    TestBed.overrideProvider(IS_DESKTOP, { useValue: false });
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();

    const menuIcon = fixture.debugElement.query(By.css('[data-img="header-menu"]'));
    const closeIcon = fixture.debugElement.query(By.css('[data-img="header-close"]'));
    expect(menuIcon).toBeTruthy();
    expect(closeIcon).toBeFalsy();
  });

  it(`should show close icon when show flag is true`, () => {
    TestBed.overrideProvider(IS_MOBILE, { useValue: true });
    TestBed.overrideProvider(IS_TABLET, { useValue: false });
    TestBed.overrideProvider(IS_DESKTOP, { useValue: false });
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();

    let menuIcon = fixture.debugElement.query(By.css('[data-img="header-menu"]'));
    menuIcon.nativeElement.click();
    fixture.detectChanges();

    menuIcon = fixture.debugElement.query(By.css('[data-img="header-menu"]'));
    const closeIcon = fixture.debugElement.query(By.css('[data-img="header-close"]'));

    expect(menuIcon).toBeFalsy();
    expect(closeIcon).toBeTruthy();
  });
});
