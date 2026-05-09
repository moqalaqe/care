import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ComponentRef,
  inject,
  OnDestroy,
  OnInit,
  Type,
  ViewContainerRef,
  viewChild,
} from '@angular/core';

import { SVG } from '@core/consts/SVGs';

import { DialogRef } from './dialog.model';

@Component({
  selector: 'mdcr-dialog',
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'mdcr-dialog-host',
  },
})
export class DialogComponent implements OnDestroy, OnInit {
  private readonly cd = inject(ChangeDetectorRef);
  private readonly dialogRef = inject(DialogRef);

  public readonly SVG = SVG;

  public childComponentType!: Type<unknown>;

  private readonly insertionPoint = viewChild.required('toInsert', { read: ViewContainerRef });

  private componentRef?: ComponentRef<unknown>;

  public ngOnInit(): void {
    this.loadChildComponent(this.childComponentType);
  }

  public ngOnDestroy(): void {
    this.componentRef?.destroy();
  }

  public closeDialog(): void {
    this.dialogRef.close();
  }

  private loadChildComponent(componentType: Type<unknown>): void {
    const insertionPoint = this.insertionPoint();
    insertionPoint.clear();
    this.componentRef = insertionPoint.createComponent(componentType);
  }
}
