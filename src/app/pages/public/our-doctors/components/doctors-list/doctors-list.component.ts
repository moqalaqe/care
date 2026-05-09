import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaginatorComponent } from '@shared/components/paginator/paginator.component';

import { Doctor } from '../../models/doctor.model';
import { DoctorCardComponent } from '../../components/doctor-card/doctor-card.component';

@Component({
  selector: 'mdcr-doctors-list',
  imports: [CommonModule, DoctorCardComponent, PaginatorComponent],
  templateUrl: './doctors-list.component.html',
  styleUrl: './doctors-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorsListComponent {
  public readonly doctors = input<Doctor[]>([]);
  public readonly pageChange = output<number>();

  public readonly page = signal(1);
  public readonly pageSize = signal(8);

  public readonly pagedDoctors = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    const end = start + this.pageSize();

    return this.doctors().slice(start, end);
  });

  public onPageChange(page: number): void {
    this.page.set(page);
  }
}
