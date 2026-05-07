import type {
  RegisterFormErrors,
  RegisterFormValues,
  RegisterPayload,
} from "../types/register";

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value: string) {
  return /^[+()\-\s\d]{7,}$/.test(value.trim());
}

function isBlank(value: string) {
  return value.trim().length === 0;
}

export function validatePersonalStep(values: RegisterFormValues) {
  const errors: RegisterFormErrors = {};

  if (isBlank(values.firstName)) errors.firstName = "First name is required.";
  if (isBlank(values.lastName)) errors.lastName = "Last name is required.";
  if (isBlank(values.email)) {
    errors.email = "Email is required.";
  } else if (!isValidEmail(values.email)) {
    errors.email = "Email must be valid.";
  }
  if (isBlank(values.phone)) errors.phone = "Phone number is required.";
  if (isBlank(values.dateOfBirth)) {
    errors.dateOfBirth = "Date of birth is required.";
  }

  return errors;
}

export function validateDetailedInfoStep(values: RegisterFormValues) {
  const errors: RegisterFormErrors = {};

  if (isBlank(values.nationalId)) {
    errors.nationalId = "National ID / Patient ID is required.";
  }
  if (isBlank(values.addressLine1)) {
    errors.addressLine1 = "Address Line 1 is required.";
  }
  if (isBlank(values.city)) errors.city = "City is required.";
  if (isBlank(values.state)) errors.state = "State / Province is required.";
  if (isBlank(values.country)) errors.country = "Country is required.";
  if (isBlank(values.postalCode)) {
    errors.postalCode = "Postal Code is required.";
  }
  if (!values.bloodType) errors.bloodType = "Blood Type is required.";
  if (isBlank(values.emergencyContactName)) {
    errors.emergencyContactName = "Emergency Contact Name is required.";
  }
  if (isBlank(values.emergencyContactPhone)) {
    errors.emergencyContactPhone = "Emergency Contact Phone is required.";
  }

  return errors;
}

export function validateSecurityStep(values: RegisterFormValues) {
  const errors: RegisterFormErrors = {};

  if (isBlank(values.password)) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }
  if (isBlank(values.confirmPassword)) {
    errors.confirmPassword = "Confirm password is required.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Confirm password must match password.";
  }
  if (!values.securityQuestion) {
    errors.securityQuestion = "Security question is required.";
  }
  if (isBlank(values.securityAnswer)) {
    errors.securityAnswer = "Security answer is required.";
  }
  if (!values.acceptedTerms) {
    errors.acceptedTerms = "Terms checkbox must be checked.";
  }

  return errors;
}

export function validateAllRegisterSteps(values: RegisterFormValues) {
  return {
    ...validatePersonalStep(values),
    ...validateDetailedInfoStep(values),
    ...validateSecurityStep(values),
  };
}

export function buildRegisterPayload(
  values: RegisterFormValues,
): RegisterPayload {
  return {
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    dateOfBirth: values.dateOfBirth,
    pronouns: values.pronouns,
    nationalId: values.nationalId.trim(),
    address: {
      line1: values.addressLine1.trim(),
      line2: values.addressLine2.trim(),
      city: values.city.trim(),
      state: values.state.trim(),
      country: values.country.trim(),
      postalCode: values.postalCode.trim(),
    },
    bloodType: values.bloodType,
    emergencyContact: {
      name: values.emergencyContactName.trim(),
      phone: values.emergencyContactPhone.trim(),
    },
    password: values.password,
    securityQuestion: values.securityQuestion,
    securityAnswer: values.securityAnswer.trim(),
    acceptedTerms: values.acceptedTerms,
  };
}
