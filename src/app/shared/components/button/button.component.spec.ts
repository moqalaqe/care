import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentRef } from '@angular/core';
import { By } from '@angular/platform-browser';

import { ButtonComponent } from './button.component';
import { BUTTON_STYLES } from './button.consts';

describe('ButtonComponent', () => {
  let fixture: ComponentFixture<ButtonComponent>;
  let componentRef: ComponentRef<ButtonComponent>;
  let component: ButtonComponent;

  beforeEach(() => {
    TestBed.overrideComponent(ButtonComponent, {}).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    componentRef = fixture.componentRef;
    component = fixture.componentInstance;
  });

  it('should have style class', () => {
    componentRef.setInput('styleClass', BUTTON_STYLES.filled);
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(button.classList.contains(BUTTON_STYLES.filled)).toBe(true);
  });

  it('should show icon', () => {
    componentRef.setInput('iconPath', 'testPath');
    fixture.detectChanges();

    const buttonIcon = fixture.debugElement.query(By.css('img'));
    expect(buttonIcon).toBeTruthy();
  });

  it('should show label', () => {
    const testLabel = 'Test Label';
    componentRef.setInput('label', testLabel);
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(button.textContent).toContain(testLabel);
  });

  it('should be disabled on disabled = true', () => {
    componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    expect(button.disabled).toBe(true);
  });

  it('should emit click event', () => {
    const emitSpy = jest.spyOn(component.buttonClick, 'emit');
    const button = fixture.debugElement.query(By.css('button')).nativeElement;
    button.click();

    expect(emitSpy).toHaveBeenCalled();
  });
});
