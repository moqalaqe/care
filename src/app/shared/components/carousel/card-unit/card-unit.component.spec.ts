import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentRef } from '@angular/core';
import { By } from '@angular/platform-browser';

import { CardUnitComponent } from './card-unit.component';

describe('CardUnitComponent', () => {
  let fixture: ComponentFixture<CardUnitComponent>;
  let componentRef: ComponentRef<CardUnitComponent>;

  beforeEach(() => {
    TestBed.overrideComponent(CardUnitComponent, {}).compileComponents();

    fixture = TestBed.createComponent(CardUnitComponent);
    componentRef = fixture.componentRef;

    componentRef.setInput('tag', 'Author');
    componentRef.setInput('content', 'test');
  });

  it('should have --active style behaviour when isActive = true', () => {
    componentRef.setInput('isActive', true);
    fixture.detectChanges();

    const cardContainer = fixture.debugElement.query(By.css('.card-container')).nativeElement;
    const cardContent = fixture.debugElement.queryAll(By.css('.content'));

    expect(cardContainer.classList.contains('card-container--active')).toBe(true);
    for (const element of cardContent) {
      expect(element.nativeElement.classList.contains('content--active')).toBe(true);
    }
  });

  it('should not have --active style behaviour when isActive = false', () => {
    componentRef.setInput('isActive', false);
    fixture.detectChanges();

    const cardContainer = fixture.debugElement.query(By.css('.card-container')).nativeElement;
    const cardContent = fixture.debugElement.queryAll(By.css('.content'));

    expect(cardContainer.classList.contains('card-container--active')).toBe(false);
    for (const element of cardContent) {
      expect(element.nativeElement.classList.contains('content--active')).toBe(false);
    }
  });
});
