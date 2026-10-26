import { api } from "@/utils/axios";
import type { ProfileApiResponse, UpdateProfileRequest, UserProfile } from "../types";

export const profileService = {
  getMyProfile: async (): Promise<UserProfile> => {
    const response = await api.get<ProfileApiResponse>("/profile/me");
    return response.data.data;
  },

  getPublicProfile: async (username: string): Promise<UserProfile> => {
    const response = await api.get<ProfileApiResponse>(`/profile/${username}`);
    return response.data.data;
  },

  updateProfile: async (payload: UpdateProfileRequest): Promise<UserProfile> => {
    const response = await api.put<ProfileApiResponse>("/profile/me", payload);
    return response.data.data;
  },
};
