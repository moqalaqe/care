import { ClinicianPosition } from './clinician-positions';

export const SORT_OPTIONS = [
  { value: 'asc', label: 'A–Z' },
  { value: 'desc', label: 'Z–A' },
];

export const POSITIONS = [
  { value: ClinicianPosition.ORTHOPEDIC_SURGEON, label: ClinicianPosition.ORTHOPEDIC_SURGEON },
  { value: ClinicianPosition.NEUROLOGIST, label: ClinicianPosition.NEUROLOGIST },
  { value: ClinicianPosition.GENERAL_PRACTITIONER, label: ClinicianPosition.GENERAL_PRACTITIONER },
  { value: ClinicianPosition.IMMUNOLOGIST, label: ClinicianPosition.IMMUNOLOGIST },
];
