import { ChangeDetectionStrategy, Component } from '@angular/core';

import { HeroComponent } from './hero/hero.component';
import { AboutComponent } from './about/about.component';
import { BookAppointmentComponent } from './book-appointment/book-appointment.component';
import { HowItWorksComponent } from './how-it-works/how-it-works.component';
import { NewsletterComponent } from './newsletter-subscription/newsletter-subscription.component';
import { FacilitiesComponent } from './facilities/facilities.component';

@Component({
  selector: 'mdcr-main-page',
  imports: [
    HeroComponent,
    AboutComponent,
    BookAppointmentComponent,
    HowItWorksComponent,
    NewsletterComponent,
    FacilitiesComponent,
  ],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainPageComponent {}
