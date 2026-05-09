import { ChangeDetectionStrategy, Component, ElementRef, inject, input, OnInit } from '@angular/core';

@Component({
  selector: 'mdcr-card-unit',
  templateUrl: './card-unit.component.html',
  styleUrl: './card-unit.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardUnitComponent implements OnInit {
  private readonly elementRef = inject(ElementRef);

  public readonly isActive = input.required<boolean>();
  public readonly tag = input.required<string>();
  public readonly content = input.required<string>();
  public readonly unitWidth = input<number>(400);
  public readonly imageSrc = input<string | undefined>('');
  public readonly cliniciansContent = input<string | undefined>('');

  public ngOnInit(): void {
    this.elementRef.nativeElement.style.setProperty('--unit-width', `${this.unitWidth()}px`);
  }
}
