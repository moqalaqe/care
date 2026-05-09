import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'mdcr-input-search',
  templateUrl: './input-search.component.html',
  styleUrl: './input-search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputSearchComponent {
  public readonly placeholder = input<string>('');
  public readonly type = input<string>('text');
  public readonly iconPath = input<string | undefined>();
  public readonly iconAlt = input<string>('');
  public readonly isDisabled = input<boolean>(false);
  public readonly value = input<string>('');
  public readonly valueChange = output<string>();
}
