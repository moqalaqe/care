export interface UnitInfo {
  tag: string;
  content: string;
  image?: string;
  cliniciansContent?: string;
}

export interface GetPreviewToAddModel {
  unitsToShow: UnitInfo[];
  unitType: string;
  moveToNext: boolean;
  initialContentLength: number;
  isDesktop: boolean;
}

export interface AdjustUnitsToShowModel extends GetPreviewToAddModel {
  currentOffset: number;
  transitionStep: number;
}
