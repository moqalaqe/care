import { ChangeDetectionStrategy, Component, computed, forwardRef, input, signal } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ValidationErrors } from '@angular/forms';

import { SVG } from '@core/consts/SVGs';

import { INPUT_TYPES } from './input.consts';

@Component({
  selector: 'mdcr-input',
  templateUrl: './input.component.html',
  styleUrl: './input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  public readonly name = input<string>();
  public readonly label = input<string>();
  public readonly type = input<string>();
  public readonly placeholder = input<string>();
  public readonly errors = input<ValidationErrors | null>();
  public readonly isInvalid = computed(() => Boolean(this.errors()));
  public readonly isPasswordVisible = signal<boolean>(false);

  public readonly INPUT_TYPES = INPUT_TYPES;

  public readonly SVG = SVG;

  public value = '';

  public onChange!: (value: string) => void;
  public onTouched!: () => void;

  public writeValue(value: string): void {
    this.value = value;
  }

  public registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public handleInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.onChange(this.value);
  }

  public setPasswordVisibility(): void {
    this.isPasswordVisible?.set(!this.isPasswordVisible());
  }
}
