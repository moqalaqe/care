import { ChangeDetectionStrategy, Component, OnInit, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { WA_WINDOW, WA_SESSION_STORAGE } from '@ng-web-apis/common';

import { PublicDoctorProfileDto } from '@core/models/doctor.model';
import { ButtonComponent } from '@shared/components/button/button.component';
import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { DoctorApiService } from '@core/services/doctor-api.service';

const DEFAULT_DOCTOR_PHOTO_URL = 'assets/svg/default-photo.svg';

@Component({
  selector: 'mdcr-doctor-profile',
  imports: [ButtonComponent],
  templateUrl: './doctor-profile.component.html',
  styleUrl: './doctor-profile.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorProfileComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly window = inject(WA_WINDOW);
  private readonly sessionStorage = inject(WA_SESSION_STORAGE);
  private readonly doctorApiService = inject(DoctorApiService);

  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public readonly doctorProfile = signal<PublicDoctorProfileDto | undefined>(undefined);

  public readonly fullName = computed(() =>
    `${this.doctorProfile()?.firstName ?? ''} ${this.doctorProfile()?.lastName ?? ''}`.trim(),
  );

  public readonly photo = computed(
    () =>
      this.doctorProfile()?.photoUrl ??
      ((this.doctorProfile()?.id ?? this.doctorId)
        ? this.doctorApiService.getPhotoUrl(String(this.doctorProfile()?.id ?? this.doctorId))
        : DEFAULT_DOCTOR_PHOTO_URL),
  );

  public readonly position = computed(() => this.doctorProfile()?.position ?? '');

  public readonly languages = computed(() => this.doctorProfile()?.languages ?? []);

  public readonly educationLines = computed(() => this.splitLines(this.doctorProfile()?.education));

  public readonly qualificationLines = computed(() => this.splitLines(this.doctorProfile()?.qualification));

  public readonly biographyParagraphs = computed(() => this.splitParagraphs(this.doctorProfile()?.biography));

  public doctorId = '';

  public ngOnInit(): void {
    this.handleResolvedProfile();
    this.subscribeToRouteData();
    this.loadDoctorProfile();
  }

  public backToList(): void {
    const returnTo = this.sessionStorage.getItem('doctorReturnUrl') || '/clinicians';
    let queryParams: Record<string, unknown> = {};
    try {
      const raw = this.sessionStorage.getItem('doctorsQuery');
      queryParams = raw ? JSON.parse(raw) : {};
    } catch {
      queryParams = {};
    }
    this.router.navigate([returnTo], { queryParams });
  }

  public onImgError(e: Event): void {
    const img = e.target as HTMLImageElement | null;
    if (img) {
      img.onerror = null;
      img.src = DEFAULT_DOCTOR_PHOTO_URL;
    }
  }

  private handleResolvedProfile(): void {
    const resolved = this.activatedRoute.snapshot.data['profile'] as PublicDoctorProfileDto | undefined;

    if (resolved && typeof resolved === 'object' && 'id' in resolved) {
      this.doctorProfile.set(resolved);
      this.scrollToTop();
    }
  }

  private subscribeToRouteData(): void {
    this.activatedRoute.data.pipe(takeUntilDestroyed()).subscribe(({ profile }) => {
      if (profile && typeof profile === 'object' && 'id' in profile) {
        this.doctorProfile.set(profile as PublicDoctorProfileDto);
        this.scrollToTop();
      }
    });
  }

  private loadDoctorProfile(): void {
    this.doctorId = this.activatedRoute.snapshot.paramMap.get('id') ?? '';

    if (this.activatedRoute.snapshot.data['profile']) {
      return;
    }

    if (!this.doctorId) {
      this.navigateToDoctorsList();
      return;
    }

    this.doctorApiService
      .getPublicProfile(this.doctorId)
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (profile) => {
          this.doctorProfile.set(profile);
          this.scrollToTop();
        },
        error: () => {
          this.navigateToDoctorsList();
        },
      });
  }

  private navigateToDoctorsList(): void {
    this.router.navigate(['/clinicians']);
  }

  private splitLines(value?: string | null): string[] {
    return value
      ? value
          .split(';')
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
  }

  private splitParagraphs(text?: string | null): string[] {
    return (text ?? '')
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  private scrollToTop(): void {
    this.window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
