import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { NgStyle } from '@angular/common';

import { ButtonComponent } from '../button/button.component';
import { BUTTON_STYLES } from '../button/button.consts';

@Component({
  selector: 'mdcr-paginator',
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss',
  imports: [NgStyle, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginatorComponent {
  public readonly pageChange = output<number>();

  public readonly page = input.required<number>();
  public readonly pageSize = input.required<number>();
  public readonly totalItems = input.required<number>();
  public readonly paginatorStyle = input<Record<string, string> | null>(null);

  public readonly totalPages = computed(() => Math.max(1, Math.ceil(this.totalItems() / this.pageSize())));

  public readonly canPrev = computed(() => this.page() > 1);
  public readonly canNext = computed(() => this.page() < this.totalPages());

  public BUTTON_STYLES = BUTTON_STYLES;

  public prev(): void {
    if (this.canPrev()) this.pageChange.emit(this.page() - 1);
  }

  public next(): void {
    if (this.canNext()) this.pageChange.emit(this.page() + 1);
  }
}
