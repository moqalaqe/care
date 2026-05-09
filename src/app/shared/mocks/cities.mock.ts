import { CityOption, FilterOption } from '@core/models/city.model';

export const MOCK_STATES_DATA: FilterOption[] = [
  { label: 'California', value: 'CA' },
  { label: 'New York', value: 'NY' },
  { label: 'Texas', value: 'TX' },
];

export const MOCK_CITIES_DATA: CityOption[] = [
  { state: 'CA', name: 'Los Angeles' },
  { state: 'CA', name: 'San Francisco' },
  { state: 'NY', name: 'New York City' },
  { state: 'TX', name: 'Dallas' },
];
