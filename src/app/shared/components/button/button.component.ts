import { ChangeDetectionStrategy, Component, ElementRef, inject, input, OnInit, output } from '@angular/core';

@Component({
  selector: 'mdcr-button',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent implements OnInit {
  private readonly elementRef = inject(ElementRef);

  public readonly label = input<string>();
  public readonly iconPath = input<string>();
  public readonly iconAlt = input<string>();
  public readonly styleClass = input<string>();
  public readonly type = input<string>('button');
  public readonly disabled = input<boolean>(false);
  public readonly buttonWidth = input<string>();
  public readonly buttonClick = output<void>();

  public ngOnInit(): void {
    if (this.buttonWidth()) {
      this.elementRef.nativeElement.style.setProperty('--button-width', this.buttonWidth());
    }
  }
}
