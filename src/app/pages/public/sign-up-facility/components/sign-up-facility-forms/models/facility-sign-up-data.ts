export interface FacilitySignUpData {
  facilityAddress: FacilityAddressData;
  facilityDetails: FacilityDetailsData;
  personalInfo: PersonalInfoData;
}

interface FacilityAddressData {
  state: string;
  city: string;
  street: string;
}

interface FacilityDetailsData {
  type: string;
  name: string;
  licenseNumber: string;
  issueDate: string;
  expireDate: string;
  file: File | null;
  phone: string;
  website?: string;
}

interface PersonalInfoData {
  name: string;
  surname: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword?: string;
  terms?: boolean;
}
