import {
  Component,
  ChangeDetectionStrategy,
  input,
  ElementRef,
  HostListener,
  signal,
  OnInit,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';

import { WA_WINDOW } from '@ng-web-apis/common';

import { SVG } from '@core/consts/SVGs';

const BASE_OFFSET = 350;

@Component({
  selector: 'mdcr-navs-highlight',
  imports: [CommonModule],
  templateUrl: './navs-highlight.component.html',
  styleUrl: './navs-highlight.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavContainerComponent implements OnInit {
  private readonly window = inject(WA_WINDOW);

  public readonly navItems = input<string[]>([]);
  public readonly sectionRefs = input<readonly ElementRef<HTMLElement>[]>([]);

  public readonly activeItem = signal<string>('');

  public readonly isActive = signal<boolean>(false);

  public readonly isVisible = signal<boolean>(false);

  public readonly SVG = SVG;

  private scrollOffsetNearEnd = this.window.innerHeight - BASE_OFFSET;

  public ngOnInit(): void {
    this.activeItem.set('Introduction');
  }

  @HostListener('window:scroll', [])
  public onScroll(): void {
    this.updateScrollOffsetNearEnd();

    const scrollTop = this.window.scrollY; // header offset
    const trigger = scrollTop + this.scrollOffsetNearEnd;

    for (const ref of this.sectionRefs()) {
      const el = ref.nativeElement;
      const top = el.getBoundingClientRect().top + scrollTop;

      if (trigger >= top) {
        this.activeItem.set(el.id);
      }
    }
  }

  public selectItem(item: string): void {
    const targetSection = this.getTargetSection(item);

    if (targetSection) {
      const targetTop = targetSection.nativeElement.getBoundingClientRect().top + this.window.scrollY;
      const marginTop = this.calculateMarginTop(targetTop);

      targetSection.nativeElement.style.scrollMarginTop = `${marginTop}px`;

      targetSection.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }

  public onKeyDown(event: KeyboardEvent, item: string): void {
    if (event.key === 'Enter') {
      this.selectItem(item);
    }
  }
  public onKeyDownContainer(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.isVisible.set(!this.isVisible());
    }
  }

  public toggleVisibility(): void {
    this.isVisible.set(!this.isVisible());
  }

  public toggleActive(): void {
    this.isActive.set(!this.isActive());
  }

  private getTargetSection(item: string): ElementRef<HTMLElement> | undefined {
    return this.sectionRefs().find((ref) => ref.nativeElement.id === item);
  }

  private calculateMarginTop(targetTop: number): number {
    const defaultOffset = this.window.innerHeight - BASE_OFFSET;
    const largeScreenOffset = this.window.innerHeight / 3;
    const smallScreenOffset = defaultOffset - 20;

    if (this.window.innerWidth <= 1700) {
      return smallScreenOffset;
    }

    const sumFirstThreeHeights = this.getSumFirstThreeSectionsHeights();

    if (sumFirstThreeHeights <= 0) {
      return smallScreenOffset;
    }

    const diff = defaultOffset - largeScreenOffset;
    const progress = (targetTop - largeScreenOffset + 20) / (sumFirstThreeHeights + diff);
    const clampedProgress = Math.min(Math.max(progress, 0), 1);
    const offset = largeScreenOffset + clampedProgress * diff;

    return offset - 20;
  }

  private getSumFirstThreeSectionsHeights(): number {
    return this.sectionRefs()
      .slice(0, 3)
      .reduce((sum, section) => sum + section.nativeElement.offsetHeight, 0);
  }

  private updateScrollOffsetNearEnd(): void {
    const defaultOffset = this.window.innerHeight - BASE_OFFSET;
    const largeScreenOffset = this.window.innerHeight / 3;
    const sumFirstThreeHeights = this.getSumFirstThreeSectionsHeights();

    if (this.window.innerWidth > 1700 && sumFirstThreeHeights > 0) {
      const progress = Math.min(1, this.window.scrollY / sumFirstThreeHeights);
      this.scrollOffsetNearEnd = largeScreenOffset + progress * (defaultOffset - largeScreenOffset);
    } else {
      this.scrollOffsetNearEnd = defaultOffset;
    }
  }
}
