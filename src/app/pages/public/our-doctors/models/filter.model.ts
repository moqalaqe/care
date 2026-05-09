type SortDirection = 'none' | 'asc' | 'desc';

export interface FilterOption {
  value: string;
  label: string;
}

export interface DoctorsFilters {
  searchTerm: string;
  languages: string[];
  positions: string[];
  sortBy: SortDirection;
}
