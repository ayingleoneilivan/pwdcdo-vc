import { VALIDATION_RULES } from "./constants";

/**
 * Validates if a value is not empty
 */
export const required = (value) => {
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return value !== null && value !== undefined && value !== "";
};

/**
 * Validates email format
 */
export const email = (value) => {
  if (!value) return true; // Optional by default
  return VALIDATION_RULES.EMAIL.test(value);
};

/**
 * Validates Philippine phone number format
 */
export const phoneNumber = (value) => {
  if (!value) return true; // Optional by default
  return VALIDATION_RULES.PHONE.test(value);
};

/**
 * Validates reference code format
 */
export const referenceCode = (value) => {
  if (!value) return true; // Optional by default
  return VALIDATION_RULES.REFERENCE_CODE.test(value);
};

/**
 * Validates minimum length
 */
export const minLength = (min) => (value) => {
  if (!value) return true; // Optional by default
  return value.length >= min;
};

/**
 * Validates maximum length
 */
export const maxLength = (max) => (value) => {
  if (!value) return true; // Optional by default
  return value.length <= max;
};

/**
 * Validates minimum value (for numbers)
 */
export const minValue = (min) => (value) => {
  if (!value) return true; // Optional by default
  return Number(value) >= min;
};

/**
 * Validates maximum value (for numbers)
 */
export const maxValue = (max) => (value) => {
  if (!value) return true; // Optional by default
  return Number(value) <= max;
};

/**
 * Validates if date is in the past
 */
export const pastDate = (value) => {
  if (!value) return true; // Optional by default
  const date = new Date(value);
  return date < new Date();
};

/**
 * Validates if date is in the future
 */
export const futureDate = (value) => {
  if (!value) return true; // Optional by default
  const date = new Date(value);
  return date > new Date();
};

/**
 * Validates age requirement
 */
export const ageRequirement =
  (minAge, maxAge = 120) =>
  (dateOfBirth) => {
    if (!dateOfBirth) return true; // Optional by default

    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age >= minAge && age <= maxAge;
  };

/**
 * Error messages for validators
 */
export const errorMessages = {
  required: "This field is required",
  email: "Please enter a valid email address",
  phoneNumber: "Please enter a valid Philippine phone number",
  referenceCode: "Please enter a valid reference code (PWD-YYYY-XXXXXX)",
  minLength: (min) => `Minimum length is ${min} characters`,
  maxLength: (max) => `Maximum length is ${max} characters`,
  minValue: (min) => `Minimum value is ${min}`,
  maxValue: (max) => `Maximum value is ${max}`,
  pastDate: "Date must be in the past",
  futureDate: "Date must be in the future",
  ageRequirement: (min, max) =>
    `Age must be between ${min} and ${max} years old`,
};
