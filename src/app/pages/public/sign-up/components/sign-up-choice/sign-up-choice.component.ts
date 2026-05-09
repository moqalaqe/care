import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { Router } from '@angular/router';

import { SVG } from '@core/consts/SVGs';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';

import { OPTIONS } from './sign-up-choice.consts';

@Component({
  selector: 'mdcr-sign-up-choice',
  imports: [ButtonComponent],
  templateUrl: './sign-up-choice.component.html',
  styleUrl: './sign-up-choice.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpChoiceComponent {
  private readonly router = inject(Router);

  public readonly setChoicePageVisibility = output<boolean>();

  public readonly selectedOption = signal<string | null>(null);

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly SVG = SVG;
  public readonly OPTIONS = OPTIONS;

  public goToHomepage(): void {
    this.router.navigate(['/']);
  }

  public selectOption(optionValue: string): void {
    this.selectedOption.set(optionValue);
  }

  public toggleChoicePageVisibility(): void {
    this.setChoicePageVisibility.emit(true);
  }
}
