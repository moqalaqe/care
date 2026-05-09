import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { IS_MOBILE } from '@core/tokens/tokens';

import { ButtonComponent } from '../../../../shared/components/button/button.component';

@Component({
  selector: 'mdcr-book-appointment',
  imports: [ButtonComponent],
  templateUrl: './book-appointment.component.html',
  styleUrl: './book-appointment.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookAppointmentComponent {
  public readonly isMobile = inject(IS_MOBILE);

  public readonly BUTTON_STYLES = BUTTON_STYLES;
}
