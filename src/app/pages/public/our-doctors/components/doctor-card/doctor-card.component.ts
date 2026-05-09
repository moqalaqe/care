import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SVG } from '@core/consts/SVGs';

import { Doctor } from '../../models/doctor.model';

@Component({
  selector: 'mdcr-doctor-card',
  imports: [CommonModule],
  templateUrl: './doctor-card.component.html',
  styleUrl: './doctor-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorCardComponent {
  public readonly doctor = input.required<Doctor>();

  public readonly fullName = computed(() => `${this.doctor().firstName} ${this.doctor().lastName}`);

  public readonly languagesText = computed(() => this.doctor().languages.join(', '));

  public readonly imageUrl = computed(() => this.doctor().image || SVG.defaultDoctorImage);

  public readonly SVG = SVG;
}
