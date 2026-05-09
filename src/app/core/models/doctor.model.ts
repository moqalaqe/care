export interface PublicDoctorProfileDto {
  id: string;
  firstName: string;
  lastName: string;
  position: string;
  languages: string[];
  photoUrl?: string | null;
  qualification?: string | null;
  biography?: string | null;
  education?: string | null;
}
