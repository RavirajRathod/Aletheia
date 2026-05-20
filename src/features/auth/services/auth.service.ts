import { api } from "@/utils/axios";
import type {
  CheckEmailResponse,
  LoginRequest,
  LoginResponse,
  SignupRequest,
  SignupResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
} from "../types";

export const authService = {
  checkEmail: async (email: string) => {
    const response = await api.post<CheckEmailResponse>(
      "/auth/check-email",
      { email }
    );
    return response.data;
  },
  signup: async (data: SignupRequest) => {
    const response = await api.post<SignupResponse>("/auth/signup", data);
    return response.data;
  },
  login: async (data: LoginRequest) => {
    const response = await api.post<LoginResponse>("/auth/login", data);
    return response.data;
  },
  forgotPassword: async (data: ForgotPasswordRequest) => {
    const response = await api.post<ForgotPasswordResponse>("/auth/forgot-password", data);
    return response.data;
  },
  verifyOtp: async (data: VerifyOtpRequest) => {
    const response = await api.post<VerifyOtpResponse>("/auth/verify-otp", data);
    return response.data;
  },
  changePassword: async (data: ChangePasswordRequest) => {
    const response = await api.post<ChangePasswordResponse>("/auth/change-password", data);
    return response.data;
  },
};
