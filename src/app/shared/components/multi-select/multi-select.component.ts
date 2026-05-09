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

import { FilterOption } from '@pages/public/our-doctors/models/filter.model';
import { SVG } from '@core/consts/SVGs';
import { DropdownIdService } from '@shared/services/dropdown.service';

const DROP_DOWN_OPEN_EVENT = 'mdcr-dropdown-open';

@Component({
  selector: 'mdcr-multi-select',
  templateUrl: './multi-select.component.html',
  styleUrl: './multi-select.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MultiSelectComponent {
  private readonly document = inject(DOCUMENT);
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly dropDownIdService = inject(DropdownIdService);

  public readonly options = input<FilterOption[]>([]);
  public readonly placeholder = input<string>('Select');
  public readonly isDisabled = input<boolean>(false);
  public readonly value = input<string[]>([]);
  public readonly valueChange = output<string[]>();

  public readonly showCountOnly = input<boolean>(false);
  public readonly dropdownId = input<string | number | null>(null);

  public readonly SVG = SVG;

  public readonly isOpened = signal(false);

  public readonly hasValue = computed(() => this.value().length);

  public readonly selectedText = computed(() => {
    if (!this.hasValue()) {
      return '';
    }

    const valueLabelMap = new Map(this.options().map(({ value, label }) => [value, label]));
    const labels = this.value().map((v) => valueLabelMap.get(v) ?? v);

    switch (labels.length) {
      case 1:
        return labels[0];
      case 2:
        return `${labels[0]}, ${labels[1]}`;
      default:
        return `${labels[0]}, ${labels[1]} +${labels.length - 2}`;
    }
  });

  public readonly visibleLabel = computed(() => {
    const selectValues = this.value() ?? [];

    if (this.isOpened()) {
      return this.frozenLabel();
    }
    if (!selectValues.length) {
      return this.placeholder();
    }
    if (selectValues.length === 1) {
      const map = new Map(this.options().map(({ value, label }) => [value, label]));
      const label = map.get(this.value()[0]) ?? this.value()[0];

      return `${this.placeholder()}: ${label}`;
    }

    return `${this.placeholder()}: (${selectValues.length})`;
  });

  private readonly frozenLabel = signal<string>('');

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
      this.frozenLabel.set(
        this.hasValue()
          ? this.showCountOnly()
            ? `(${this.value().length})`
            : `${this.placeholder()}: ${this.selectedText()}`
          : this.placeholder(),
      );
      this.document.dispatchEvent(
        new CustomEvent<{ id: string }>(DROP_DOWN_OPEN_EVENT, { detail: { id: this.instanceId } }),
      );
      this.isOpened.set(true);
      return;
    }

    this.close();
  }

  public clearSelection(event?: Event): void {
    event?.stopPropagation();
    this.valueChange.emit([]);
    this.close();
  }

  public isSelected(selectedValue: string): boolean {
    return this.value().includes(selectedValue);
  }

  public toggleValue(v: string, event?: Event): void {
    event?.stopPropagation();

    const newValue = this.value().includes(v) ? this.value().filter((val) => val !== v) : [...this.value(), v];

    this.valueChange.emit(newValue);
  }
}
