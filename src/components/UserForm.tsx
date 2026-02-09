import React, { useState, useEffect } from 'react';
import { User } from '../types/user';
import { userFormSchema } from '../schema/userFormSchema';

interface UserFormProps {
  onSubmit: (user: Omit<User, 'id'>) => Promise<void>;
  initialData?: User;
  loading?: boolean;
  error?: string;
}

const UserForm: React.FC<UserFormProps> = ({
  onSubmit,
  initialData,
  loading = false,
  error = '',
}) => {
  const [formData, setFormData] = useState<Omit<User, 'id'>>({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialData) {
      const { id, ...rest } = initialData;
      setFormData(rest);
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: string
  ) => {
    const { value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    // Clear error when user starts typing
    if (errors[fieldName]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: '',
      }));
    }
  };

  const handleBlur = (fieldName: string) => {
    setTouched((prev) => ({
      ...prev,
      [fieldName]: true,
    }));
    validateField(fieldName);
  };

  const validateField = (fieldName: string) => {
    const field = userFormSchema.find((f) => f.name === fieldName);
    if (!field) return;

    const value = formData[field.name as keyof typeof formData];
    const errorMessage = field.validation ? field.validation(value as string) : null;

    setErrors((prev) => ({
      ...prev,
      [fieldName]: errorMessage || '',
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    userFormSchema.forEach((field) => {
      const value = formData[field.name as keyof typeof formData];
      const errorMessage = field.validation ? field.validation(value as string) : null;

      if (errorMessage) {
        newErrors[field.name] = errorMessage;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await onSubmit(formData);
      // Reset form on success
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
      });
      setTouched({});
    } catch (err) {
      // Error is handled by parent component
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2 className="form-title">
        {initialData ? 'Edit User' : 'Add New User'}
      </h2>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="form-fields">
        {userFormSchema.map((field) => (
          <div key={field.name} className="form-field">
            <label htmlFor={field.name}>{field.label}</label>
            <input
              id={field.name}
              type={field.type}
              placeholder={field.placeholder}
              value={formData[field.name as keyof typeof formData]}
              onChange={(e) => handleChange(e, field.name)}
              onBlur={() => handleBlur(field.name)}
              className={errors[field.name] ? 'error' : ''}
              disabled={loading}
            />
            {touched[field.name] && (
              <div className="form-error">{errors[field.name]}</div>
            )}
          </div>
        ))}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update User' : 'Add User'}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
