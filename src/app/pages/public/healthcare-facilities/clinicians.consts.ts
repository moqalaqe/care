import { SVG } from '@core/consts/SVGs';
import { UnitInfo } from '@shared/components/carousel/carousel.model';

import { Doctor } from '../our-doctors/models/doctor.model';

const MOCK_CLINICIANS_DATA: Doctor[] = [
  {
    id: 1,
    firstName: 'George',
    lastName: 'Ashcroft',
    position: 'Orthopedic Surgeon',
    languages: ['English', 'Russian'],
    image: '',
  },
  {
    id: 2,
    firstName: 'Catherine',
    lastName: 'Ashford',
    position: 'Neurologist',
    languages: ['English', 'Italian', 'Spanish'],
    image: '',
  },
  {
    id: 3,
    firstName: 'Andrew',
    lastName: 'Blackwell',
    position: 'General Practitioner',
    languages: ['English', 'Danish'],
    image: '',
  },
  {
    id: 4,
    firstName: 'Grace',
    lastName: 'Ellington',
    position: 'Immunologist',
    languages: ['English', 'Arabic'],
    image: '',
  },
  {
    id: 5,
    firstName: 'Alice',
    lastName: 'Fairchild',
    position: 'Pediatrician',
    languages: ['English', 'German', 'Dutch'],
    image: '',
  },
  {
    id: 6,
    firstName: 'Linda',
    lastName: 'Cave',
    position: 'Cardiothoracic Surgeon',
    languages: ['English', 'Mandarin Chinese'],
    image: '',
  },
  { id: 7, firstName: 'David', lastName: 'Langford', position: 'Oncologist', languages: ['English'], image: '' },
  {
    id: 8,
    firstName: 'Alexander',
    lastName: 'Marchand',
    position: 'Cardiologist',
    languages: ['English', 'Portuguese', 'Spanish'],
    image: '',
  },
  {
    id: 9,
    firstName: 'Anna',
    lastName: 'Ellington',
    position: 'Dentist',
    languages: ['English', 'Chinese'],
    image: '',
  },
  {
    id: 10,
    firstName: 'Peter',
    lastName: 'Richardson',
    position: 'Cardiologist',
    languages: ['English', 'French'],
    image: '',
  },
];

export const CLINICIANS_CAROUSEL_CONTENT: UnitInfo[] = MOCK_CLINICIANS_DATA.sort((a, b) =>
  a.lastName.localeCompare(b.lastName),
).map((clinician) => ({
  image: clinician.image || SVG.defaultDoctorImage,
  tag: `${clinician.firstName} ${clinician.lastName}`,
  content: clinician.languages.join(', '),
  cliniciansContent: clinician.position,
}));
