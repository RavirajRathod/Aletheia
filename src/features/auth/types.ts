type user = {
  id: string;
  username: string;
  name: string;
  email: string;
};

type AuthState = {
  user: user | null;
  token: string | null;

  setAuth: (user: user, token: string) => void;

  logout: () => void;
};

export interface CheckEmailResponse {
  success: boolean;
  exists: boolean;
  message: string;
}

export interface SignupRequest {
  name: string;
  username: string;
  email: string;
  password: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  user: user;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  user: user;
  token: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message: string;
  user: user;
  accessToken: string;
  refreshToken: string;
}

export interface ChangePasswordRequest {
  newPassword?: string;
  password?: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message: string;
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}

export type { user, AuthState };