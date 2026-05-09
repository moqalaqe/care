import { SVG } from '@core/consts/SVGs';

interface SignUpOption {
  value: string;
  image: string;
  selectedImage: string;
  label: string;
  text: string;
}

export const OPTIONS: SignUpOption[] = [
  {
    value: 'option1',
    image: SVG.patient,
    selectedImage: SVG.patient2,
    label: 'I’m a Patient',
    text: 'Book appointments, view results, and track your health',
  },
  {
    value: 'option2',
    image: SVG.headHealthcare,
    selectedImage: SVG.headHealthcare2,
    label: 'I’m a Head of Healthcare Facility',
    text: 'Manage your clinic, oversee staff, coordinate patient care',
  },
];
