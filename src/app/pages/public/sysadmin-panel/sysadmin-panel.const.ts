import { SysadminDashboardDto, SysadminKPIs } from '@core/models/sysadminDashboard.model';

export const DEFAULT_KPIS: SysadminKPIs = {
  activeFacilities: 0,
  activePatients: 0,
  pendingReviews: 0,
  subscriptions: {
    active: 0,
    nearExpiry: 0,
  },
  patientFacilityRatio: {
    average: 0,
    topFacility: {
      name: '',
      patientCount: 0,
    },
  },
};

export const DEFAULT_DASHBOARD_SETTINGS: SysadminDashboardDto = {
  sysadminWelcomeMessage: {
    message: '',
    firstName: '',
    lastName: '',
  },
  menus: [],
  kpis: DEFAULT_KPIS,
};

export const DEFAULT_AVATAR_URL = 'assets/svg/default-photo.svg';
