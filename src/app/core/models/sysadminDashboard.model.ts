export interface SysadminDashboardDto {
  sysadminWelcomeMessage: SysadminWelcomeMessage;
  menus: SysadminMenuItem[];
  kpis: SysadminKPIs;
}

interface SysadminWelcomeMessage {
  message: string;
  firstName: string;
  lastName: string;
}

interface SysadminMenuItem {
  id: string;
  title: string;
  icon: string;
  path: string;
}

export interface SysadminKPIs {
  activeFacilities: number;
  activePatients: number;
  subscriptions: SysadminSubscriptions;
  pendingReviews: number;
  patientFacilityRatio: PatientFacilityRatio;
}

interface SysadminSubscriptions {
  active: number;
  nearExpiry: number;
}

interface PatientFacilityRatio {
  average: number;
  topFacility: TopFacility;
}

interface TopFacility {
  name: string;
  patientCount: number;
}
