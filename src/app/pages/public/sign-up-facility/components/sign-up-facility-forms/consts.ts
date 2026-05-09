import { FacilitySignUpData } from './models/facility-sign-up-data';

export const MAX_FILE_SIZE = 10 * 1024 * 1024;
export const ACCEPTED_TYPES = ['application/pdf', 'image/png', 'image/jpeg'];

export const DEFAULT_SIGN_UP_DATA: FacilitySignUpData = {
  facilityAddress: {
    state: '',
    city: '',
    street: '',
  },

  facilityDetails: {
    type: '',
    name: '',
    licenseNumber: '',
    issueDate: '',
    expireDate: '',
    file: null,
    phone: '',
    website: '',
  },

  personalInfo: {
    name: '',
    surname: '',
    phone: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  },
};
