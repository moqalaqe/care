import { ClinicianListItem } from '@core/models/clinician-list.model';

export function normalize(value: string): string {
  return value.replace(/\s+/g, '').toLowerCase();
}

export function matchesSearch(clinician: ClinicianListItem, search: string): boolean {
  const normalizedSearch = normalize(search);
  const { firstName, lastName, phoneNumber, email } = clinician;
  const fieldsToSearch = [firstName, lastName, phoneNumber, email];

  return fieldsToSearch.some((field) => normalize(field).includes(normalizedSearch));
}

export function sortClinicians(clinicians: ClinicianListItem[], order: 'asc' | 'desc'): ClinicianListItem[] {
  return [...clinicians].sort((a, b) =>
    order === 'asc' ? a.lastName.localeCompare(b.lastName) : b.lastName.localeCompare(a.lastName),
  );
}
