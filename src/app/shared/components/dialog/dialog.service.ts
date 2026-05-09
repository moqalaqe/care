import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  DOCUMENT,
  EmbeddedViewRef,
  inject,
  Injectable,
  Injector,
  Type,
} from '@angular/core';

import { take } from 'rxjs';

import { DialogConfig, DialogRef } from './dialog.model';
import { DialogComponent } from './dialog.component';

@Injectable({
  providedIn: 'root',
})
export class DialogService {
  private readonly applicationRef = inject(ApplicationRef);
  private readonly injector = inject(Injector);
  private readonly document = inject(DOCUMENT);

  private readonly dialogComponentRefMap = new Map<DialogConfig, ComponentRef<DialogComponent>>();

  public open<T = unknown>(componentType: Type<unknown>, config: DialogConfig): DialogRef<T> {
    const dialogRef = new DialogRef<T>();

    const customInjector = Injector.create({
      providers: [
        { provide: DialogConfig, useValue: config },
        { provide: DialogRef, useValue: dialogRef },
      ],
      parent: this.injector,
    });

    dialogRef.afterClosed.pipe(take(1)).subscribe(() => {
      this.removeDialogComponentFromBody(config);
    });

    const dialogComponentRef = createComponent(DialogComponent, {
      environmentInjector: this.applicationRef.injector,
      elementInjector: customInjector,
    });
    dialogComponentRef.instance.childComponentType = componentType;

    this.applicationRef.attachView(dialogComponentRef.hostView);
    const domElem = (dialogComponentRef.hostView as EmbeddedViewRef<unknown>).rootNodes[0] as HTMLElement;
    this.document.body.appendChild(domElem);

    this.dialogComponentRefMap.set(config, dialogComponentRef);

    return dialogRef;
  }

  private removeDialogComponentFromBody(config: DialogConfig): void {
    const dialog = this.dialogComponentRefMap.get(config);
    this.applicationRef.detachView(dialog!.hostView);
    dialog!.destroy();
    this.dialogComponentRefMap.delete(config);
  }
}
