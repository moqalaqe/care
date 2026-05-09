import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  computed,
  input,
  output,
  signal,
  inject,
  effect,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ValidationErrors } from '@angular/forms';

import { DropdownIdService } from '@shared/services/dropdown.service';
import { FilterOption } from '@pages/public/our-doctors/models/filter.model';
import { SVG } from '@core/consts/SVGs';

const DROP_DOWN_OPEN_EVENT = 'mdcr-dropdown-open';

@Component({
  selector: 'mdcr-option-select',
  templateUrl: './option-select.component.html',
  styleUrls: ['./option-select.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: OptionSelectComponent,
      multi: true,
    },
  ],
})
export class OptionSelectComponent implements ControlValueAccessor {
  private readonly document = inject(DOCUMENT);
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly dropDownIdService = inject(DropdownIdService);

  public readonly options = input<FilterOption[]>([]);
  public readonly placeholder = input<string>('Select');
  public readonly isDisabled = input<boolean>(false);
  public readonly iconPath = input<string | undefined>();
  public readonly iconAlt = input<string>('Select');
  public readonly dropdownId = input<string | number | null>(null);
  public readonly errors = input<ValidationErrors | null>();

  public readonly valueChange = output<string>();

  public readonly isInvalid = computed(() => Boolean(this.errors()));

  public readonly SVG = SVG;
  public readonly touched = signal(false);
  public readonly isOpened = signal(false);

  public readonly value = computed(() => this.internalValue());
  public readonly isDisabledInput = computed(() => this.isDisabled() || this.internalDisabled());
  public readonly selectedLabel = computed(() => this.options().find((o) => o.value === this.value())?.label ?? '');
  public readonly hasValue = computed(() => !!this.value() && this.options().some((o) => o.value === this.value()));

  public onChange!: (value: string) => void;
  public onTouched!: () => void;

  private readonly internalValue = signal<string>('');
  private readonly internalDisabled = signal<boolean>(false);

  private readonly autoId = this.dropDownIdService.generateDropdownId();

  private get instanceId(): string {
    return String(this.dropdownId() ?? this.autoId);
  }

  constructor() {
    effect(() => {
      const opts = this.options();
      if (!opts?.length && this.isOpened()) {
        this.close();
      }
    });
  }

  @HostListener('document:click', ['$event'])
  public onDocClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  public onEsc(): void {
    this.close();
  }

  @HostListener(`document:${DROP_DOWN_OPEN_EVENT}`, ['$event'])
  public onAnyDropDownOpen(event: Event): void {
    const otherId = (event as CustomEvent<{ id: string }>).detail?.id;
    if (otherId !== this.instanceId) {
      this.close();
    }
  }

  public togglePanel(event: Event): void {
    event.stopPropagation();
    if (this.isDisabledInput()) return;

    this.markAsTouched();

    if (!this.isOpened()) {
      this.document.dispatchEvent(
        new CustomEvent<{ id: string }>(DROP_DOWN_OPEN_EVENT, {
          detail: { id: this.instanceId },
        }),
      );
      this.isOpened.set(true);
    } else {
      this.close();
    }
  }

  public close(): void {
    this.isOpened.set(false);
  }

  public clearSelection(event?: Event): void {
    event?.stopPropagation();
    this.internalValue.set('');
    this.valueChange.emit('');
    this.onChange('');
    this.markAsTouched();
    this.close();
  }

  public onOptionClick(optionValue: string, event?: Event): void {
    event?.stopPropagation();
    if (optionValue !== this.internalValue()) {
      this.internalValue.set(optionValue);
      this.valueChange.emit(optionValue);
      this.onChange(optionValue);
    }
    this.markAsTouched();
    this.close();
  }

  public isSelected(value: string): boolean {
    return value === this.value();
  }

  public markAsTouched(): void {
    this.touched.set(true);
    this.onTouched();
  }

  public writeValue(value: string): void {
    this.internalValue.set(value ?? '');
  }

  public registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.internalDisabled.set(isDisabled);
  }
}
