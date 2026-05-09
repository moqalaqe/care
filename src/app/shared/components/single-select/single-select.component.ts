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
} from '@angular/core';
import { DOCUMENT } from '@angular/common';

import { DropdownIdService } from '@shared/services/dropdown.service';
import { FilterOption } from '@pages/public/our-doctors/models/filter.model';
import { SVG } from '@core/consts/SVGs';

const DROP_DOWN_OPEN_EVENT = 'mdcr-dropdown-open';

@Component({
  selector: 'mdcr-single-select',
  templateUrl: './single-select.component.html',
  styleUrl: './single-select.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SingleSelectComponent {
  private readonly document = inject(DOCUMENT);
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly dropDownIdService = inject(DropdownIdService);

  public readonly options = input<FilterOption[]>([]);
  public readonly placeholder = input<string>('Select');
  public readonly isDisabled = input<boolean>(false);
  public readonly value = input<string>('');
  public readonly valueChange = output<string>();

  public readonly iconPath = input<string | undefined>();
  public readonly iconAlt = input<string>('Select');
  public readonly dropdownId = input<string | number | null>(null);

  public readonly SVG = SVG;

  public readonly isOpened = signal(false);

  public readonly selectedLabel = computed(
    () => this.options().find((option) => option.value === this.value())?.label ?? '',
  );

  public readonly hasValue = computed(() => {
    const currentValue = this.value();
    return !!currentValue && this.options().some((option) => option.value === currentValue);
  });

  private readonly autoId = this.dropDownIdService.generateDropdownId();

  private get instanceId(): string {
    return String(this.dropdownId() ?? this.autoId);
  }

  @HostListener('document:click', ['$event'])
  public onDocClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target as Node)) this.close();
  }

  @HostListener('document:keydown.escape')
  public onEsc(): void {
    this.close();
  }

  @HostListener(`document:${DROP_DOWN_OPEN_EVENT}`, ['$event'])
  public onAnyDropDownOpen(event: Event): void {
    const otherId = (event as CustomEvent<{ id: string }>).detail?.id;
    if (otherId !== this.instanceId) this.close();
  }

  public close(): void {
    this.isOpened.set(false);
  }

  public togglePanel(event: Event): void {
    event.stopPropagation();
    if (this.isDisabled()) {
      return;
    }

    if (!this.isOpened()) {
      this.document.dispatchEvent(
        new CustomEvent<{ id: string }>(DROP_DOWN_OPEN_EVENT, { detail: { id: this.instanceId } }),
      );
      this.isOpened.set(true);
    } else {
      this.close();
    }
  }

  public clearSelection(event?: Event): void {
    event?.stopPropagation();
    this.valueChange.emit('');
    this.close();
  }

  public onOptionClick(optionValue: string, event?: Event): void {
    event?.stopPropagation();
    if (optionValue !== this.value()) this.valueChange.emit(optionValue);
    this.close();
  }

  public isSelected(value: string): boolean {
    return value === this.value();
  }
}
