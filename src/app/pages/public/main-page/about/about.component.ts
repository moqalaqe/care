import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'mdcr-about',
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {}
