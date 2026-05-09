import { Facility } from '@core/models/facility.model';

export const FACILITIES_DATA: Facility[] = [
  {
    id: '1',
    city: 'Los Angeles',
    facilityName: 'California Health',
    facilityType: 'Clinic',
    state: 'California',
    street: '123 Sunset Blvd',
    phoneNumber: '+1 254-751-4000',
    website: 'california-health.org',
    photoKey: 'string',
  },
  {
    id: '2',
    city: 'Houston',
    facilityName: 'Texas Medical',
    facilityType: 'Center',
    state: 'Texas',
    street: '777 Main St',
    phoneNumber: '+1 254-751-5000',
    website: 'texas-medical.org',
    photoKey: 'string',
  },
  {
    id: '3',
    city: 'Los Angeles',
    facilityName: 'New York Care',
    facilityType: 'Center',
    state: 'New York',
    street: '1890 5th Avenue',
    phoneNumber: '+1 254-751-6000',
    website: 'newyork-care.org',
    photoKey: 'string',
  },
];

export const DEFAULT_HEALTHCARE_FACILITY = FACILITIES_DATA[0];
export const DEFAULT_HEALTHCARE_FACILITY_PICTURE = '/assets/png/Frame 2134281174.png';
