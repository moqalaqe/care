import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CUSTOM_ELEMENTS_SCHEMA, Directive, input } from '@angular/core';

import { WA_NAVIGATOR } from '@ng-web-apis/common';

import { ContactsComponent } from './contacts.component';

@Directive({
  selector: '[mdcrTooltip]',
})
export class MockTooltipDirective {
  public readonly message = input.required<string>();
  public readonly messageOnClick = input<string>();
  public readonly changeStatusOnClick = input.required<boolean>();
  public readonly position = input.required<string>();
}

const MOCK_NAVIGATOR = {
  clipboard: {
    writeText: jest.fn(),
  },
};

describe('ContactsComponent', () => {
  let fixture: ComponentFixture<ContactsComponent>;
  let component: ContactsComponent;

  beforeEach(() => {
    TestBed.overrideComponent(ContactsComponent, {
      set: {
        imports: [MockTooltipDirective],
        providers: [
          {
            provide: WA_NAVIGATOR,
            useValue: MOCK_NAVIGATOR,
          },
        ],
        schemas: [CUSTOM_ELEMENTS_SCHEMA],
      },
    }).compileComponents();

    fixture = TestBed.createComponent(ContactsComponent);
    component = fixture.componentInstance;
  });

  it(`should call 'copyToClipboard' method on click on button`, () => {
    const copyToClipboardSpy = jest.spyOn(component, 'copyToClipboard');
    const copyButton = fixture.debugElement.query(By.css('mdcr-button'));
    copyButton.triggerEventHandler('buttonClick');

    expect(copyToClipboardSpy).toHaveBeenCalled();
  });

  it(`should copy to clipboard on 'copyToClipboard' method call`, () => {
    MOCK_NAVIGATOR.clipboard.writeText.mockClear();
    const TEST_ARGUMENT = 'test';
    component.copyToClipboard(TEST_ARGUMENT);

    expect(MOCK_NAVIGATOR.clipboard.writeText).toHaveBeenCalledTimes(1);
    expect(MOCK_NAVIGATOR.clipboard.writeText).toHaveBeenCalledWith(TEST_ARGUMENT);
  });
});
