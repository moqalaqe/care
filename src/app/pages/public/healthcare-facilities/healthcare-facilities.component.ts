import { ChangeDetectionStrategy, Component, DOCUMENT, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { forkJoin } from 'rxjs/internal/observable/forkJoin';
import { map } from 'rxjs/operators';

import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { BillboardComponent } from '@shared/components/billboard/billboard.component';
import { CarouselComponent } from '@shared/components/carousel/carousel.component';
import { CAROUSEL_UNIT_STYLES } from '@shared/components/carousel/carousel.consts';
import { FacilityApiService } from '@core/services/facility-api.service';
import { FacilityWithPicture } from '@core/models/facility.model';

import { HealthcareFacilityComponent } from './components/healthcare-facility/healthcare-facility.component';
import {
  DEFAULT_HEALTHCARE_FACILITY,
  FACILITIES_DATA,
  DEFAULT_HEALTHCARE_FACILITY_PICTURE,
} from './healthcare-facilites.const.compoment';
import { CLINICIANS_CAROUSEL_CONTENT } from './clinicians.consts';

@Component({
  selector: 'mdcr-our-doctors',
  imports: [CarouselComponent, CommonModule, BillboardComponent, HealthcareFacilityComponent],
  templateUrl: './healthcare-facilities.component.html',
  styleUrl: './healthcare-facilities.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthcareFacilitiesComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);
  private readonly facilityApiService = inject(FacilityApiService);

  public readonly BUTTON_STYLES = BUTTON_STYLES;
  public readonly FACILITIES_DATA = FACILITIES_DATA;
  public readonly CLINICIANS_CAROUSEL_CONTENT = CLINICIANS_CAROUSEL_CONTENT;
  public readonly UNIT_STYLES = CAROUSEL_UNIT_STYLES;
  public readonly windowWidth = signal(0);

  public readonly cardsCarouselContent = signal(CLINICIANS_CAROUSEL_CONTENT);

  public readonly facilityWithPicture = signal<FacilityWithPicture>({
    ...DEFAULT_HEALTHCARE_FACILITY,
    pictureUrl: DEFAULT_HEALTHCARE_FACILITY_PICTURE,
  });
  public readonly isLoaded = signal(false);

  public id: string | null = null;

  public ngOnInit(): void {
    const width = this.document.documentElement.clientWidth;
    this.windowWidth.set(width);
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const facilityId = params.get('id');
      if (facilityId) {
        this.loadFacilityData(facilityId);
      } else {
        this.router.navigate(['/']);
      }
    });
  }

  // TODO: remove when DB is ready
  private selectFacilityFromMockData(id: string): void {
    this.id = id;
    const facility = this.FACILITIES_DATA.find((item) => item.id === id);
    if (facility) {
      this.facilityWithPicture.set({
        ...facility,
        pictureUrl: DEFAULT_HEALTHCARE_FACILITY_PICTURE,
      });
      return;
    }

    this.router.navigate(['/']);
  }

  private loadFacilityData(id: string): void {
    forkJoin({
      data: this.facilityApiService.getFacilityById(id),
      facilityPicture: this.facilityApiService.getFacilityPublicProfilePicture(id),
    })
      .pipe(
        map(({ data, facilityPicture }) => ({
          ...data,
          pictureUrl: URL.createObjectURL(facilityPicture),
        })),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (facilityWithPicture) => {
          this.facilityWithPicture.set(facilityWithPicture);
          this.isLoaded.set(true);
        },
        error: () => {
          this.isLoaded.set(true);
          this.selectFacilityFromMockData(id);
        },
      });
  }
}
