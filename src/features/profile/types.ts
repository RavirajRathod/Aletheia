export interface SocialLinks {
  twitter?: string;
  github?: string;
  linkedin?: string;
  instagram?: string;
  [key: string]: string | undefined;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  username: string;
  avatar?: string | null;
  coverImage?: string | null;
  bio?: string | null;
  contactNum?: string | null;
  location?: string | null;
  website?: string | null;
  socialLinks?: SocialLinks | null;
  isPrivate: boolean;
  createdAt: string | Date;
  updatedAt?: string | Date;
}

export interface UpdateProfileRequest {
  name?: string;
  username?: string;
  avatar?: string | null;
  coverImage?: string | null;
  bio?: string | null;
  contactNum?: string | null;
  location?: string | null;
  website?: string | null;
  socialLinks?: SocialLinks | null;
  isPrivate?: boolean;
}

export interface ProfileApiResponse {
  success: boolean;
  message?: string;
  data: UserProfile;
}
