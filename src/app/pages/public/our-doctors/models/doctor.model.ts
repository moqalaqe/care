export interface Doctor {
  id: string | number;
  firstName: string;
  lastName: string;
  position: string;
  languages: string[];
  image: string | null;
}
