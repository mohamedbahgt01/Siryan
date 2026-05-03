/** Types for the login page */

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginFormErrors {
  email?: string;
  password?: string;
  general?: string;
}

export interface LoginState {
  formData: LoginFormData;
  errors: LoginFormErrors;
  isLoading: boolean;
  showPassword: boolean;
  isSuccess: boolean;
}

export interface RoleHint {
  icon: React.ReactNode;
  label: string;
}
