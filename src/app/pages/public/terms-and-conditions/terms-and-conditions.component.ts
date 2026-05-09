import { ChangeDetectionStrategy, Component, ElementRef, viewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BillboardComponent } from '@shared/components/billboard/billboard.component';
import { NavContainerComponent } from '@shared/components/navs-highlight/navs-highlight.component';

import { SECTIONS_HIGHLIGHT } from './terms-and-conditions.consts';

@Component({
  selector: 'mdcr-terms-and-conditions',
  imports: [CommonModule, BillboardComponent, NavContainerComponent],
  templateUrl: './terms-and-conditions.component.html',
  styleUrl: './terms-and-conditions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TermsAndConditionsComponent {
  public readonly sectionRefs = viewChildren<ElementRef<HTMLElement>>('sectionRef');

  public readonly SECTIONS_HIGHLIGHT = SECTIONS_HIGHLIGHT;
}
