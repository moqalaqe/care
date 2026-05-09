import { Facility } from '@pages/public/sysadmin-panel/content/components/list-of-facilities/facility.model';

export interface facilityList {
  content: Facility[];
  totalElements: number;
}
