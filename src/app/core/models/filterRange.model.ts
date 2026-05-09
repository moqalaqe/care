export interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

export interface FilterRange extends DateRange {
  label: string;
  hasDates: boolean;
}
