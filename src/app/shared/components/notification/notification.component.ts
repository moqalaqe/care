import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';

import { DialogConfig, DialogRef } from '@shared/components/dialog/dialog.model';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';

import { NotificationModel } from './notification.model';
import { NotificationModes } from './notification.consts';

@Component({
  selector: 'mdcr-notification',
  imports: [ButtonComponent],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationComponent implements OnInit {
  private readonly dialogConfig = inject(DialogConfig);
  private readonly dialogRef = inject(DialogRef);

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly NotificationMode = NotificationModes;

  public configData!: NotificationModel;

  public ngOnInit(): void {
    this.configData = this.dialogConfig.data;
  }

  public onCancel(): void {
    this.dialogRef.close(false);
  }

  public onSubmit(): void {
    this.dialogRef.close(true);
  }
}
