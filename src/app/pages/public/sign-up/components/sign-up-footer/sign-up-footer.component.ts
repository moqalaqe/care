import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'mdcr-sign-up-footer',
  imports: [RouterLink],
  templateUrl: './sign-up-footer.component.html',
  styleUrl: './sign-up-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpFooterComponent {}
