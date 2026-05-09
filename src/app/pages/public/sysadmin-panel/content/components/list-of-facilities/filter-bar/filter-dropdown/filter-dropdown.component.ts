import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
  signal,
} from '@angular/core';

import { SVG } from '@core/consts/SVGs';

@Component({
  selector: 'mdcr-filter-dropdown',
  imports: [CommonModule],
  templateUrl: './filter-dropdown.component.html',
  styleUrl: './filter-dropdown.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilterDropdownComponent {
  private readonly elementRef = inject(ElementRef);

  public readonly SVG = SVG;

  public readonly label = input.required<string>();
  public readonly options = input.required<string[]>();
  public readonly clearFilters = input.required<boolean>();

  public readonly isDropDownOpened = signal<boolean>(false);
  public readonly selectedOptions = signal<string[]>([]);

  public readonly toggled = output<string>();
  public readonly onOptionSelect = output<string[]>();

  public readonly hasSelectedOptions = computed(() => this.selectedOptions().length > 0);

  constructor() {
    effect(() => {
      if (this.clearFilters()) {
        this.clearSelectedOptions();
      }
    });
  }

  public handleToggle(): void {
    this.isDropDownOpened.update((state) => !state);
    this.toggled.emit(this.label());
  }

  public selectOption(selectedOption: string): void {
    this.selectedOptions.update((option) =>
      option.includes(selectedOption) ? option.filter((item) => item !== selectedOption) : [...option, selectedOption],
    );

    this.onOptionSelect.emit(this.selectedOptions());
  }

  public clearSelectedOptions(): void {
    this.selectedOptions.set([]);
    this.onOptionSelect.emit(this.selectedOptions());
  }

  @HostListener('document:click', ['$event.target'])
  public onDocumentClick(target: EventTarget | null): void {
    if (!(target instanceof HTMLElement)) {
      return;
    }
    const clickedInside = this.elementRef.nativeElement.contains(target);
    if (!clickedInside && this.isDropDownOpened()) {
      this.isDropDownOpened.set(false);
    }
  }
}
