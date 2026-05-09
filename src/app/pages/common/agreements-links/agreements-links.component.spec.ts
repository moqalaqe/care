import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentRef } from '@angular/core';
import { By } from '@angular/platform-browser';

import { AgreementsLinksComponent } from './agreements-links.component';

describe('AgreementsLinksComponent', () => {
  let fixture: ComponentFixture<AgreementsLinksComponent>;
  let componentRef: ComponentRef<AgreementsLinksComponent>;

  beforeEach(() => {
    TestBed.overrideComponent(AgreementsLinksComponent, {}).compileComponents();

    fixture = TestBed.createComponent(AgreementsLinksComponent);
    componentRef = fixture.componentRef;
  });

  it('should show links when hideLinks() = false', () => {
    componentRef.setInput('hideLinks', false);
    fixture.detectChanges();

    const linksContainer = fixture.debugElement.query(By.css('.links-container')).nativeElement;
    expect(linksContainer.classList.contains('hide')).toBe(false);
  });

  it('should hide links when hideLinks() = true', () => {
    componentRef.setInput('hideLinks', true);
    fixture.detectChanges();

    const linksContainer = fixture.debugElement.query(By.css('.links-container')).nativeElement;
    expect(linksContainer.classList.contains('hide')).toBe(true);
  });
});
