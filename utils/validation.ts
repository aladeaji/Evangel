import { ConvertFormData } from '@/types/convert';

export interface ValidationErrors {
  name?: string;
  phone?: string;
  followUpLeader?: string;
}

export function validateConvertForm(data: ConvertFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.name.trim()) {
    errors.name = 'Name is required';
  } else if (data.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[\d\s\-+()]{7,20}$/.test(data.phone.trim())) {
    errors.phone = 'Enter a valid phone number';
  }

  if (!data.followUpLeader.trim()) {
    errors.followUpLeader = 'Follow-up leader is required';
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
