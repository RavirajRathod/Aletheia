export type UserStatus = "ACTIVE" | "BLOCKED" | "DELETED";

export interface AdminUserListingItem {
  id: string;
  userId: string | null;
  email: string;
  name: string | null;
  username: string | null;
  status: UserStatus;
  lastLoginAt: string | null;
  registeredAt: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUserDetail {
  id: string;
  userId: string | null;
  email: string;
  name: string | null;
  username: string | null;
  status: UserStatus;
  lastLoginAt: string | null;
  registeredAt: string;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
  avatar: string | null;
  coverImage: string | null;
  bio: string | null;
  contactNum: string | null;
  location: string | null;
  website: string | null;
  socialLinks: Record<string, string> | null;
  isPrivate: boolean;
  hasActiveAccount: boolean;
}

export interface Role {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    admins: number;
  };
  admins?: Array<{
    id: string;
    email: string;
    name: string | null;
    isActive: boolean;
    lastLoginAt: string | null;
    createdAt: string;
  }>;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string | null;
  roleId: string;
  role: {
    id: string;
    name: string;
    description: string | null;
  };
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  blockedUsers: number;
  deletedUsers: number;
}

export interface GetUsersResponse {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  users: AdminUserListingItem[];
}
