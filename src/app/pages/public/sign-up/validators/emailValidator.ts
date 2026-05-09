import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function emailValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    // Rule: No spaces are allowed
    if (/\s/.test(control.value)) {
      return { noSpaces: true };
    }

    // Rule: Must contain one and only one '@' symbol
    const parts = control.value.split('@');
    if (parts.length !== 2) {
      return { invalidFormat: true };
    }

    const [localPart, domainPart] = parts;

    // Rule: Total email address max length is 100 characters
    if (control.value.length > 100) {
      return { maxLength: true };
    }

    // Rule: Local part validation (min 1, max 63 characters)
    if (localPart.length < 1 || localPart.length > 63) {
      return { localPartLength: true };
    }

    // Rule: Local part special characters are not at the beginning/end or consecutive
    if (/^[._-]|[-._]$|[-_.]{2,}/.test(localPart)) {
      return { invalidLocalPartChars: true };
    }

    // Rule: Local part character set (letters, numbers, '.', '_', '-')
    if (!/^[a-zA-Z0-9._-]*$/.test(localPart)) {
      return { invalidLocalPartCharacters: true };
    }

    // Rule: Domain part validation
    const domainParts = domainPart.split('.');
    if (domainParts.length < 2) {
      return { invalidDomain: true };
    }

    const domainName = domainParts[0];
    const tld = domainParts[1]; // TLD is the last label in a domain name — the part after the final dot.

    // Rule: Domain name min 1, max 63 characters
    if (domainName.length < 1 || domainName.length > 63) {
      return { domainNameLength: true };
    }

    // Rule: Domain name special characters are not at the beginning/end or consecutive
    if (/^[-]|[-]$|--/.test(domainName)) {
      return { invalidDomainNameChars: true };
    }

    // Rule: Domain name character set (letters, numbers, '-')
    if (!/^[a-zA-Z0-9-]*$/.test(domainName)) {
      return { invalidDomainNameCharacters: true };
    }

    // Rule: TLD min 2 characters and letters only
    if (tld.length < 2 || !/^[a-zA-Z]+$/.test(tld)) {
      return { invalidTld: true };
    }

    return null;
  };
}
