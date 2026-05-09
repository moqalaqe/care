import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { SignUpHeaderComponent } from './components/sign-up-header/sign-up-header.component';
import { SignUpFormComponent } from './components/sign-up-form/sign-up-form.component';
import { SignUpFooterComponent } from './components/sign-up-footer/sign-up-footer.component';
import { SignUpChoiceComponent } from './components/sign-up-choice/sign-up-choice.component';

@Component({
  selector: 'mdcr-sign-up-page',
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SignUpHeaderComponent, SignUpFormComponent, SignUpFooterComponent, SignUpChoiceComponent],
})
export class SignupPageComponent {
  public readonly showChoicePageFlag = signal(false);

  public handleShowChoicePageFlag(value: boolean): void {
    this.showChoicePageFlag.set(value);
  }
}
