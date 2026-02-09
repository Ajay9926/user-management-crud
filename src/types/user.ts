export interface User {
  id?: string | number;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  email: string;
}

export interface FormFieldConfig {
  name: keyof User;
  label: string;
  type: 'text' | 'email' | 'tel';
  placeholder: string;
  required: boolean;
  validation?: (value: string) => string | null;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  loading: boolean;
}
