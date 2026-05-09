import { ChangeDetectionStrategy, Component, OnInit, inject, viewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BUTTON_STYLES } from '@shared/components/button/button.consts';
import { ButtonComponent } from '@shared/components/button/button.component';
import { NotFoundComponent } from '@shared/components/not-found/not-found.component';
import { BillboardComponent } from '@shared/components/billboard/billboard.component';

import { DoctorsFiltersComponent } from './components/doctors-filters/doctors-filters.component';
import { DoctorsListComponent } from './components/doctors-list/doctors-list.component';
import { DoctorsStore } from './services/doctors-store.service';
import { DoctorsFilters } from './models/filter.model';

@Component({
  selector: 'mdcr-our-doctors',
  imports: [
    CommonModule,
    DoctorsFiltersComponent,
    DoctorsListComponent,
    ButtonComponent,
    NotFoundComponent,
    BillboardComponent,
  ],
  templateUrl: './our-doctors.component.html',
  styleUrl: './our-doctors.component.scss',
  providers: [DoctorsStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OurDoctorsComponent implements OnInit {
  public readonly store = inject(DoctorsStore);
  public readonly filtersCmp = viewChild(DoctorsFiltersComponent);

  public readonly BUTTON_STYLES = BUTTON_STYLES;

  public ngOnInit(): void {
    this.store.loadFromMock();
  }

  public onFiltersChange(filters: DoctorsFilters): void {
    this.store.patchFilters(filters);
  }

  public clearAll(): void {
    this.store.clearFilters();
    this.filtersCmp()?.onClearAll();
  }
}
