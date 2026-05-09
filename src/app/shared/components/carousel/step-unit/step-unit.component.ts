import { ChangeDetectionStrategy, Component, ElementRef, inject, input, OnInit } from '@angular/core';

@Component({
  selector: 'mdcr-step-unit',
  templateUrl: './step-unit.component.html',
  styleUrl: './step-unit.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepUnitComponent implements OnInit {
  private readonly elementRef = inject(ElementRef);

  public readonly isActive = input.required<boolean>();
  public readonly tag = input.required<string>();
  public readonly content = input.required<string>();
  public readonly unitWidth = input<number>(400);

  public ngOnInit(): void {
    this.elementRef.nativeElement.style.setProperty('--unit-width', `${this.unitWidth()}px`);
  }
}
