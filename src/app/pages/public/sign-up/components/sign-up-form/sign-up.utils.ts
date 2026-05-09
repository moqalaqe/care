export function formatFirstName(name: string): string {
  return name.toLowerCase().replace(/(^|\s|-)\S/g, (char) => char.toUpperCase());
}

export function formatLastName(name?: string | null): string {
  if (!name) return '';
  return name.replace(/(^|\s|-|')(\S)/g, (match, separator, char) => `${separator}${char.toUpperCase()}`);
}

export function formatPhoneNumber(value: string | null): string | null {
  if (!value || value === '+' || value.startsWith('+ ')) {
    return value;
  }

  let formattedValue = value.replace(/\s+/g, '');

  if (!formattedValue.startsWith('+')) {
    formattedValue = `+${formattedValue}`;
  }
  formattedValue = `+ ${formattedValue.substring(1)}`;

  return formattedValue;
}

export function preparePhoneNumberForRequest(value: string | null): string {
  if (!value) return '';

  let phone = value.replace(/\s+/g, '');

  if (!phone.startsWith('+')) {
    phone = `+${phone}`;
  }

  return phone;
}
