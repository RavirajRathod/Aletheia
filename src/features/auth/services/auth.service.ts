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
  LogoutResponse,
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
    const response = await api.post<ForgotPasswordResponse>("/auth/send-otp", { ...data, type: "forgot-password" });
    return response.data;
  },
  verifyOtp: async (data: VerifyOtpRequest) => {
    const response = await api.post<VerifyOtpResponse>("/auth/verify-otp", { ...data, type: "forgot-password" });
    return response.data;
  },
  changePassword: async (data: ChangePasswordRequest) => {
    const response = await api.post<ChangePasswordResponse>("/auth/change-password", data);
    return response.data;
  },
  logoutUser: async () => {
    const response = await api.post<LogoutResponse>("/auth/logout");
    return response.data;
  },
  sendSignupOtp: async (data: ForgotPasswordRequest) => {
    const response = await api.post<ForgotPasswordResponse>("/auth/send-otp", { ...data, type: "signup" });
    return response.data;
  },
  verifySignupOtp: async (data: VerifyOtpRequest) => {
    const response = await api.post<{ success: boolean; message: string }>("/auth/verify-otp", { ...data, type: "signup" });
    return response.data;
  },

  // Settings password reset (authenticated user)
  sendSettingsResetOtp: async () => {
    const response = await api.post<{ success: boolean; message: string }>("/auth/settings/send-reset-otp");
    return response.data;
  },
  verifySettingsResetOtp: async (otp: string) => {
    const response = await api.post<{ success: boolean; message: string }>("/auth/settings/verify-reset-otp", { otp });
    return response.data;
  },
  resetPassword: async (newPassword: string) => {
    const response = await api.post<ChangePasswordResponse>("/auth/change-password", { newPassword });
    return response.data;
  },
};
