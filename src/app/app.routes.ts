import { Routes } from '@angular/router';

import { DoctorProfileResolver } from '@pages/public/doctor-profile/doctor-profile.resolver';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/public/main-page/main-page.component').then((m) => m.MainPageComponent),
  },
  {
    path: 'sign-up',
    loadComponent: () => import('./pages/public/sign-up/sign-up.component').then((m) => m.SignupPageComponent),
  },
  {
    path: 'sign-up-facility',
    loadComponent: () =>
      import('./pages/public/sign-up-facility/sign-up-facility.component').then((m) => m.SignUpFacilityComponent),
  },
  {
    path: 'sign-in',
    loadComponent: () => import('./pages/public/sign-in/sign-in.component').then((m) => m.SigninComponent),
  },
  {
    path: 'recover',
    loadComponent: () =>
      import('./pages/public/recover-password/recover-password.component').then((m) => m.RecoverPasswordComponent),
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('./pages/public/privacy-policy/privacy-policy.component').then((m) => m.PrivacyPolicyComponent),
  },
  {
    path: 'terms-conditions',
    loadComponent: () =>
      import('./pages/public/terms-and-conditions/terms-and-conditions.component').then(
        (m) => m.TermsAndConditionsComponent,
      ),
  },
  {
    path: 'clinicians',
    loadComponent: () => import('./pages/public/our-doctors/our-doctors.component').then((m) => m.OurDoctorsComponent),
  },
  {
    path: 'clinicians/:id',
    loadComponent: () =>
      import('./pages/public/doctor-profile/doctor-profile.component').then((m) => m.DoctorProfileComponent),
    resolve: { profile: DoctorProfileResolver },
    runGuardsAndResolvers: 'paramsOrQueryParamsChange',
  },
  {
    path: 'coming-soon',
    loadComponent: () => import('./pages/public/coming-soon/coming-soon.component').then((m) => m.ComingSoonComponent),
  },
  {
    path: 'sysadmin-panel',
    loadComponent: () =>
      import('./pages/public/sysadmin-panel/sysadmin-panel.component').then((m) => m.SysadminPanelComponent),
  },
  {
    path: 'clinicians-dashboard',
    loadComponent: () =>
      import('@pages/private/clinician-list/clinician-list.component').then((m) => m.ClinicianListComponent),
  },
  {
    path: 'healthcare-facilities',
    loadComponent: () =>
      import('./pages/public/healthcare-facilities-list/healthcare-facilities-list.component').then(
        (m) => m.HealthcareFacilitiesListComponent,
      ),
  },
  {
    path: 'healthcare-facilities/:id',
    loadComponent: () =>
      import('./pages/public/healthcare-facilities/healthcare-facilities.component').then(
        (m) => m.HealthcareFacilitiesComponent,
      ),
  },
];
