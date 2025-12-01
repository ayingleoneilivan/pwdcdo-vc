import { reactive, computed } from "vue";
import * as validators from "../utils/validators";

/**
 * Composable for form validation
 * @param {object} initialData - Initial form data
 * @param {object} rules - Validation rules
 * @returns {object} Form data, errors, and validation functions
 */
export function useFormValidation(initialData = {}, rules = {}) {
  const formData = reactive({ ...initialData });
  const errors = reactive({});
  const touched = reactive({});

  // Mark field as touched
  const touch = (field) => {
    touched[field] = true;
  };

  // Validate single field
  const validateField = (field) => {
    const fieldRules = rules[field];
    if (!fieldRules) return true;

    const value = formData[field];
    let error = null;

    for (const rule of fieldRules) {
      const isValid = rule.validator(value);
      if (!isValid) {
        error = rule.message;
        break;
      }
    }

    errors[field] = error;
    return !error;
  };

  // Validate all fields
  const validate = () => {
    let isValid = true;

    for (const field in rules) {
      const fieldIsValid = validateField(field);
      if (!fieldIsValid) {
        isValid = false;
      }
    }

    return isValid;
  };

  // Clear errors for a field
  const clearError = (field) => {
    errors[field] = null;
  };

  // Clear all errors
  const clearErrors = () => {
    for (const field in errors) {
      errors[field] = null;
    }
  };

  // Reset form to initial state
  const reset = () => {
    for (const field in formData) {
      formData[field] = initialData[field];
    }
    clearErrors();
    for (const field in touched) {
      touched[field] = false;
    }
  };

  // Check if form has been modified
  const isDirty = computed(() => {
    return Object.keys(touched).some((key) => touched[key]);
  });

  // Check if form is valid
  const isValid = computed(() => {
    return !Object.values(errors).some(
      (error) => error !== null && error !== undefined
    );
  });

  return {
    formData,
    errors,
    touched,
    isDirty,
    isValid,
    touch,
    validateField,
    validate,
    clearError,
    clearErrors,
    reset,
  };
}

/**
 * Helper to create validation rules
 */
export const createRule = (validator, message) => {
  return { validator, message };
};

/**
 * Common validation rule sets
 */
export const commonRules = {
  required: (message = validators.errorMessages.required) =>
    createRule(validators.required, message),

  email: (message = validators.errorMessages.email) =>
    createRule(validators.email, message),

  phoneNumber: (message = validators.errorMessages.phoneNumber) =>
    createRule(validators.phoneNumber, message),

  minLength: (min, message = validators.errorMessages.minLength(min)) =>
    createRule(validators.minLength(min), message),

  maxLength: (max, message = validators.errorMessages.maxLength(max)) =>
    createRule(validators.maxLength(max), message),

  ageRequirement: (
    min,
    max,
    message = validators.errorMessages.ageRequirement(min, max)
  ) => createRule(validators.ageRequirement(min, max), message),
};
