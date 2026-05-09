import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentRef } from '@angular/core';
import { By } from '@angular/platform-browser';

import { StepUnitComponent } from './step-unit.component';

describe('StepUnitComponent', () => {
  let fixture: ComponentFixture<StepUnitComponent>;
  let componentRef: ComponentRef<StepUnitComponent>;

  beforeEach(() => {
    TestBed.overrideComponent(StepUnitComponent, {}).compileComponents();

    fixture = TestBed.createComponent(StepUnitComponent);
    componentRef = fixture.componentRef;

    componentRef.setInput('tag', 'Author');
    componentRef.setInput('content', 'test');
  });

  it('should have --active style behaviour when isActive = true', () => {
    componentRef.setInput('isActive', true);
    fixture.detectChanges();

    const step = fixture.debugElement.query(By.css('.step')).nativeElement;
    const content = fixture.debugElement.query(By.css('.content')).nativeElement;

    expect(step.classList.contains('step--active')).toBe(true);
    expect(content.classList.contains('content--active')).toBe(true);
  });

  it('should not have --active style behaviour when isActive = false', () => {
    componentRef.setInput('isActive', false);
    fixture.detectChanges();

    const step = fixture.debugElement.query(By.css('.step')).nativeElement;
    const content = fixture.debugElement.query(By.css('.content')).nativeElement;

    expect(step.classList.contains('step--active')).toBe(false);
    expect(content.classList.contains('content--active')).toBe(false);
  });
});
