import type { AxiosResponse, AxiosError } from "axios";
import { toast } from "react-toastify";
import { useAuthStore } from "@/features/auth/store";

export const handleResponseSuccess = (response: AxiosResponse) => {
  // Automatically setup data in auth state on successful login/signup/otp-verify with token/user
  const token = response.data && (response.data.token || response.data.accessToken || response.data.user?.accessToken);
  if (response.data && token && response.data.user) {
    useAuthStore.getState().setAuth(response.data.user, token);
  }

  // Display success toast if there is a message (excluding background validation calls)
  const isSilentRequest = response.config.url?.includes("/check-email");
  if (response.data && response.data.message && !isSilentRequest) {
    toast.success(response.data.message);
  }

  return response;
};

export const handleResponseError = (error: AxiosError) => {
  // Display error toast (excluding background validation calls)
  const isSilentRequest = error.config?.url?.includes("/check-email");
  if (!isSilentRequest) {
    const errorData = error.response?.data as { message?: string } | undefined;
    const errorMessage =
      errorData?.message ||
      error.message ||
      "An unexpected error occurred.";
    toast.error(errorMessage);
  }

  return Promise.reject(error);
};
