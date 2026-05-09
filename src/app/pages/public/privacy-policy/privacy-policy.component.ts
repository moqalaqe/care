import { ChangeDetectionStrategy, Component, ElementRef, viewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BillboardComponent } from '@shared/components/billboard/billboard.component';
import { NavContainerComponent } from '@shared/components/navs-highlight/navs-highlight.component';

import { SECTIONS_HIGHLIGHT } from './privacy-policy.consts';

@Component({
  selector: 'mdcr-privacy-policy',
  imports: [CommonModule, BillboardComponent, NavContainerComponent],
  templateUrl: './privacy-policy.component.html',
  styleUrl: './privacy-policy.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyPolicyComponent {
  public readonly sectionRefs = viewChildren<ElementRef<HTMLElement>>('sectionRef');

  public readonly SECTIONS_HIGHLIGHT = SECTIONS_HIGHLIGHT;
}
