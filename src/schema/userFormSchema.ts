import { FormFieldConfig } from '../types/user';

const validateEmail = (value: string): string | null => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value) ? null : 'Invalid email address';
};

const validatePhone = (value: string): string | null => {
  const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
  return phoneRegex.test(value) ? null : 'Invalid phone number';
};

const validateRequired = (value: string): string | null => {
  return value.trim().length > 0 ? null : 'This field is required';
};

export const userFormSchema: FormFieldConfig[] = [
  {
    name: 'firstName',
    label: 'First Name',
    type: 'text',
    placeholder: 'Enter first name',
    required: true,
    validation: validateRequired,
  },
  {
    name: 'lastName',
    label: 'Last Name',
    type: 'text',
    placeholder: 'Enter last name',
    required: true,
    validation: validateRequired,
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'Enter email address',
    required: true,
    validation: (value) => validateRequired(value) || validateEmail(value),
  },
  {
    name: 'phoneNumber',
    label: 'Phone Number',
    type: 'tel',
    placeholder: 'Enter phone number',
    required: true,
    validation: (value) => validateRequired(value) || validatePhone(value),
  },
];
