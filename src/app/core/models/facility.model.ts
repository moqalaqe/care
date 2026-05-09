export interface Facility {
  id: string;
  city: string;
  state: string;
  street: string;
  facilityType: string;
  facilityName: string;
  photoKey: string;
  phoneNumber: string;
  website?: string;
}

export interface FacilityWithPicture extends Facility {
  pictureUrl: string;
}
