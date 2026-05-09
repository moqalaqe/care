import { Component } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { TOOLTIP_ACTION_STATUS, TOOLTIP_POSITION } from '@shared/directives/tooltip.consts';

import { TooltipDirective } from './tooltip.directive';

@Component({
  selector: 'mdcr-test-host',
  template: `<button
    mdcrTooltip
    message="Copy to clipboard"
    messageOnClick="Copied"
    [changeStatusOnClick]="changeStatusOnClick"
    [position]="TOOLTIP_POSITION.right"
  >
    test
  </button>`,
})
class TestHostComponent {
  public readonly TOOLTIP_POSITION = TOOLTIP_POSITION;

  public changeStatusOnClick = true;
}

describe('TooltipDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let component: TestHostComponent;

  beforeEach(() => {
    TestBed.overrideComponent(TestHostComponent, {
      set: {
        imports: [TooltipDirective],
      },
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  afterEach(() => {
    const tooltip = document.body.querySelector('.tooltip');
    if (tooltip) {
      tooltip.remove();
    }
  });

  it('should show the tooltip on mouseenter', () => {
    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('mouseenter');

    expect(document.body.querySelector('.tooltip')).toBeTruthy();
  });

  it('should hide the tooltip on mouseleave', () => {
    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('mouseenter');
    button.triggerEventHandler('mouseleave');

    expect(document.body.querySelector('.tooltip')).toBeNull();
  });

  it('should change style on click for changeStatusOnClick = true', () => {
    component.changeStatusOnClick = true;
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('mouseenter');
    button.nativeElement.click();

    const tooltip = document.body.querySelector('.tooltip');
    expect(tooltip?.classList.contains(`tooltip--${TOOLTIP_ACTION_STATUS.waiting}`)).toBe(false);
    expect(tooltip?.classList.contains(`tooltip--${TOOLTIP_ACTION_STATUS.submitted}`)).toBe(true);
  });

  it('should not change style on click for changeStatusOnClick = false', () => {
    component.changeStatusOnClick = false;
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('mouseenter');
    button.nativeElement.click();

    const tooltip = document.body.querySelector('.tooltip');
    expect(tooltip?.classList.contains(`tooltip--${TOOLTIP_ACTION_STATUS.waiting}`)).toBe(true);
    expect(tooltip?.classList.contains(`tooltip--${TOOLTIP_ACTION_STATUS.submitted}`)).toBe(false);
  });

  it('should hide the tooltip with delay on mouseleave when button clicked and changeStatusOnClick = true', fakeAsync(() => {
    component.changeStatusOnClick = true;
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('mouseenter');
    button.nativeElement.click();
    button.triggerEventHandler('mouseleave');

    expect(document.body.querySelector('.tooltip')).toBeTruthy();
    tick(3000);
    expect(document.body.querySelector('.tooltip')).toBeNull();
  }));

  it('should hide the tooltip immediately on mouseleave when button clicked and changeStatusOnClick = false', () => {
    component.changeStatusOnClick = false;
    fixture.detectChanges();
    const button = fixture.debugElement.query(By.css('button'));
    button.triggerEventHandler('mouseenter');
    button.nativeElement.click();
    button.triggerEventHandler('mouseleave');

    expect(document.body.querySelector('.tooltip')).toBeNull();
  });
});
