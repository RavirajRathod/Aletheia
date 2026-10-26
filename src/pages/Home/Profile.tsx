import React, { useState } from "react";
import {
  Globe,
  MapPin,
  Calendar,
  Lock,
  Globe2,
  Mail,
  Phone,
  Edit3,

  AlertCircle,
  ExternalLink,
  Shield,
  Clock,
  Sparkles,
  Camera,
} from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { profileService } from "@/features/profile/services/profile.service";
import type { UserProfile, UpdateProfileRequest } from "@/features/profile/types";
import { useAuthStore } from "@/features/auth/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// ─── SVG Mock Cover & Avatar Fallbacks ───────────────────────────────────────
const defaultCoverSvg = `data:image/svg+xml;utf8,<svg viewBox="0 0 1200 400" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="%23111827"/><stop offset="50%" stop-color="%231f2937"/><stop offset="100%" stop-color="%230f172a"/></linearGradient><radialGradient id="r" cx="80%" cy="20%" r="60%"><stop offset="0%" stop-color="%23eab308" stop-opacity="0.25"/><stop offset="100%" stop-color="%23000000" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="400" fill="url(%23g)"/><rect width="1200" height="400" fill="url(%23r)"/><circle cx="950" cy="80" r="140" fill="none" stroke="%23374151" stroke-width="2" stroke-dasharray="6 6"/><circle cx="200" cy="300" r="220" fill="none" stroke="%23374151" stroke-width="1.5" opacity="0.3"/></svg>`;

const defaultAvatarSvg = `data:image/svg+xml;utf8,<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><rect width="100" height="100" fill="%2318181b"/><circle cx="50" cy="40" r="20" fill="%23eab308" opacity="0.85"/><path d="M20 90 Q50 60 80 90" fill="%2327272a"/><circle cx="50" cy="40" r="16" fill="%2318181b"/></svg>`;

export const Profile = () => {
  const queryClient = useQueryClient();
  const authUser = useAuthStore((state) => state.user);
  const setAuth = useAuthStore((state) => state.setAuth);
  const token = useAuthStore((state) => state.token);

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<UpdateProfileRequest>({});

  // Fetch authenticated user's profile
  const {
    data: profile,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<UserProfile>({
    queryKey: ["myProfile"],
    queryFn: () => profileService.getMyProfile(),
    retry: 1,
  });

  // Mutation for updating profile
  const updateMutation = useMutation({
    mutationFn: (updatedData: UpdateProfileRequest) =>
      profileService.updateProfile(updatedData),
    onSuccess: (data) => {
      queryClient.setQueryData(["myProfile"], data);
      setIsEditing(false);

      // Sync auth state if name or username changed
      if (authUser && token && (authUser.name !== data.name || authUser.username !== data.username)) {
        setAuth(
          {
            ...authUser,
            name: data.name,
            username: data.username,
          },
          token
        );
      }
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || "Failed to update profile";
      toast.error(msg);
    },
  });

  // Start editing handler
  const handleOpenEdit = () => {
    if (!profile) return;
    setFormData({
      name: profile.name || "",
      username: profile.username || "",
      avatar: profile.avatar || "",
      coverImage: profile.coverImage || "",
      bio: profile.bio || "",
      contactNum: profile.contactNum || "",
      location: profile.location || "",
      website: profile.website || "",
      isPrivate: profile.isPrivate ?? false,
      socialLinks: {
        twitter: profile.socialLinks?.twitter || "",
        github: profile.socialLinks?.github || "",
        linkedin: profile.socialLinks?.linkedin || "",
        instagram: profile.socialLinks?.instagram || "",
      },
    });
    setIsEditing(true);
  };

  // Submit profile edit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prepare payload
    const payload: UpdateProfileRequest = {
      name: formData.name?.trim(),
      username: formData.username?.trim(),
      bio: formData.bio?.trim() || null,
      contactNum: formData.contactNum?.trim() || null,
      location: formData.location?.trim() || null,
      website: formData.website?.trim() || null,
      avatar: formData.avatar?.trim() || null,
      coverImage: formData.coverImage?.trim() || null,
      socialLinks: {
        twitter: formData.socialLinks?.twitter?.trim() || undefined,
        github: formData.socialLinks?.github?.trim() || undefined,
        linkedin: formData.socialLinks?.linkedin?.trim() || undefined,
        instagram: formData.socialLinks?.instagram?.trim() || undefined,
      },
    };

    updateMutation.mutate(payload);
  };

  const activeProfile: UserProfile | null = profile || (authUser ? {
    id: authUser.id,
    email: authUser.email,
    name: authUser.name,
    username: authUser.username,
    avatar: null,
    coverImage: null,
    bio: null,
    contactNum: null,
    location: null,
    website: null,
    socialLinks: null,
    isPrivate: false,
    createdAt: new Date().toISOString(),
  } : null);

  if (isLoading && !activeProfile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-10 h-10 border-4 border-yellow-500/20 border-t-yellow-500 rounded-full animate-spin" />
        <p className="text-zinc-400 text-sm font-medium animate-pulse">Loading your profile...</p>
      </div>
    );
  }

  if (isError && !activeProfile) {
    return (
      <div className="p-8 max-w-xl mx-auto mt-12 rounded-3xl border border-red-500/20 bg-red-500/5 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center mx-auto">
          <AlertCircle size={24} />
        </div>
        <h3 className="text-lg font-bold text-white">Could not load profile</h3>
        <p className="text-sm text-zinc-400">
          {(error as any)?.response?.data?.message || "An unexpected error occurred while fetching your details."}
        </p>
        <Button onClick={() => refetch()} variant="outline" className="mt-2">
          Try Again
        </Button>
      </div>
    );
  }

  const user = activeProfile!;
  const joinedDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "Recently";

  const updatedDate = user.updatedAt
    ? new Date(user.updatedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* ─── PROFILE HEADER / HERO CARD ─── */}
      <div className="relative rounded-3xl border border-zinc-800 bg-[#121215] overflow-hidden shadow-2xl">
        {/* Cover Image Banner */}
        <div className="h-48 sm:h-64 w-full relative bg-zinc-900 overflow-hidden">
          <img
            src={user.coverImage || defaultCoverSvg}
            alt="Profile Cover"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121215] via-[#121215]/30 to-transparent" />
          
          {/* Privacy badge pinned on cover */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${
                user.isPrivate
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                  : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
              }`}
            >
              {user.isPrivate ? <Lock size={12} /> : <Globe2 size={12} />}
              {user.isPrivate ? "Private Profile" : "Public Profile"}
            </span>
          </div>
        </div>

        {/* Profile Details Container */}
        <div className="px-6 sm:px-10 pb-8 pt-0 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-6">
            {/* Avatar */}
            <div className="relative group">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl border-4 border-[#121215] bg-zinc-900 overflow-hidden shadow-xl ring-2 ring-zinc-800">
                <img
                  src={user.avatar || defaultAvatarSvg}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                onClick={handleOpenEdit}
                variant="outline"
                className="flex-1 sm:flex-none border-zinc-700 hover:border-yellow-500/50 hover:bg-yellow-500/10 text-white gap-2 font-medium"
              >
                <Edit3 size={15} className="text-yellow-500" />
                Edit Profile
              </Button>
            </div>
          </div>

          {/* User Names & Bio */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {user.name}
              </h1>
              <span className="text-sm font-semibold text-zinc-400">
                @{user.username}
              </span>
            </div>

            {/* Bio */}
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
              {user.bio || (
                <span className="text-zinc-500 italic">No bio written yet. Click 'Edit Profile' to add one.</span>
              )}
            </p>

            {/* Meta Tags Row */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs sm:text-sm text-zinc-400 pt-2 font-medium">
              {user.location && (
                <div className="flex items-center gap-1.5 hover:text-zinc-300 transition-colors">
                  <MapPin size={15} className="text-yellow-500 shrink-0" />
                  <span>{user.location}</span>
                </div>
              )}

              {user.website && (
                <a
                  href={user.website.startsWith("http") ? user.website : `https://${user.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-yellow-500 hover:text-yellow-400 hover:underline transition-colors"
                >
                  <Globe size={15} className="shrink-0" />
                  <span>{user.website.replace(/^https?:\/\//, "")}</span>
                  <ExternalLink size={12} className="opacity-70" />
                </a>
              )}

              <div className="flex items-center gap-1.5">
                <Calendar size={15} className="text-zinc-500 shrink-0" />
                <span>Joined {joinedDate}</span>
              </div>

              {updatedDate && (
                <div className="flex items-center gap-1.5 text-zinc-500">
                  <Clock size={15} className="shrink-0" />
                  <span>Last active {updatedDate}</span>
                </div>
              )}
            </div>

            {/* Social Links Row */}
            {/* {user.socialLinks && Object.values(user.socialLinks).some(Boolean) && (
              <div className="flex items-center gap-2.5 pt-3">
                {user.socialLinks.twitter && (
                  <a
                    href={`https://twitter.com/${user.socialLinks.twitter.replace("@", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-sky-400 hover:border-sky-500/30 hover:bg-sky-500/10 transition-all"
                    title="Twitter / X"
                  >
                    <Twitter size={16} />
                  </a>
                )}
                {user.socialLinks.github && (
                  <a
                    href={`https://github.com/${user.socialLinks.github}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-white hover:border-zinc-600 hover:bg-zinc-800 transition-all"
                    title="GitHub"
                  >
                    <Github size={16} />
                  </a>
                )}
                {user.socialLinks.linkedin && (
                  <a
                    href={`https://linkedin.com/in/${user.socialLinks.linkedin}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-blue-400 hover:border-blue-500/30 hover:bg-blue-500/10 transition-all"
                    title="LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                )}
                {user.socialLinks.instagram && (
                  <a
                    href={`https://instagram.com/${user.socialLinks.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-pink-400 hover:border-pink-500/30 hover:bg-pink-500/10 transition-all"
                    title="Instagram"
                  >
                    <Instagram size={16} />
                  </a>
                )}
              </div>
            )} */}
          </div>
        </div>
      </div>

      {/* ─── DETAILED INFORMATION GRID ─── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Account & Security */}
        <div className="md:col-span-1 space-y-6">
          <div className="rounded-3xl border border-zinc-800 bg-[#121215] p-6 space-y-4">
            <div className="flex items-center gap-2 text-white font-bold text-base pb-3 border-b border-zinc-800/80">
              <Shield size={18} className="text-yellow-500" />
              <span>Account & Security</span>
            </div>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <span className="text-zinc-500 font-medium uppercase tracking-wider text-[10px]">
                  Email Address
                </span>
                <div className="flex items-center gap-2 text-zinc-200">
                  <Mail size={15} className="text-zinc-500 shrink-0" />
                  <span className="truncate">{user.email}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-zinc-500 font-medium uppercase tracking-wider text-[10px]">
                  Contact Phone
                </span>
                <div className="flex items-center gap-2 text-zinc-200">
                  <Phone size={15} className="text-zinc-500 shrink-0" />
                  <span>{user.contactNum || <span className="text-zinc-500 italic">Not specified</span>}</span>
                </div>
              </div>

              <div className="space-y-1 pt-2">
                <span className="text-zinc-500 font-medium uppercase tracking-wider text-[10px]">
                  Profile Visibility
                </span>
                <div className="flex items-center justify-between p-2.5 rounded-xl border border-zinc-800 bg-zinc-900/40">
                  <div className="flex items-center gap-2">
                    {user.isPrivate ? (
                      <Lock size={15} className="text-amber-400" />
                    ) : (
                      <Globe2 size={15} className="text-emerald-400" />
                    )}
                    <span className="text-xs font-semibold text-zinc-200">
                      {user.isPrivate ? "Private" : "Public"}
                    </span>
                  </div>
                  <span className="text-[11px] text-zinc-400">
                    {user.isPrivate ? "Only you can see full info" : "Visible to everyone"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Profile Overview & Meta Attributes */}
        <div className="md:col-span-2 space-y-6">
          <div className="rounded-3xl border border-zinc-800 bg-[#121215] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800/80">
              <div className="flex items-center gap-2 text-white font-bold text-base">
                <Sparkles size={18} className="text-yellow-500" />
                <span>Profile Snapshot</span>
              </div>
              <span className="text-xs text-zinc-500 font-mono">
                Synced with backend database
              </span>
            </div>

            {/* Field Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/70 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Full Name
                </span>
                <p className="text-base font-semibold text-white">{user.name}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/70 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Username
                </span>
                <p className="text-base font-semibold text-yellow-500">@{user.username}</p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/70 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Location
                </span>
                <p className="text-sm font-medium text-zinc-200">
                  {user.location || <span className="text-zinc-600 italic">—</span>}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/70 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  Personal Website
                </span>
                <p className="text-sm font-medium text-zinc-200 truncate">
                  {user.website ? (
                    <a
                      href={user.website.startsWith("http") ? user.website : `https://${user.website}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-yellow-500 hover:underline"
                    >
                      {user.website}
                    </a>
                  ) : (
                    <span className="text-zinc-600 italic">—</span>
                  )}
                </p>
              </div>
            </div>

            {/* Social Accounts Summary */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Connected Social Profiles
              </h4>
              {/* <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  {
                    name: "Twitter / X",
                    val: user.socialLinks?.twitter,
                    icon: <Twitter size={14} />,
                  },
                  {
                    name: "GitHub",
                    val: user.socialLinks?.github,
                    icon: <Github size={14} />,
                  },
                  {
                    name: "LinkedIn",
                    val: user.socialLinks?.linkedin,
                    icon: <Linkedin size={14} />,
                  },
                  {
                    name: "Instagram",
                    val: user.socialLinks?.instagram,
                    icon: <Instagram size={14} />,
                  },
                ].map((s) => (
                  <div
                    key={s.name}
                    className="p-3 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 flex flex-col gap-1"
                  >
                    <div className="flex items-center gap-1.5 text-zinc-400 text-xs">
                      {s.icon}
                      <span className="font-medium text-[11px]">{s.name}</span>
                    </div>
                    <span className="text-xs font-semibold text-white truncate">
                      {s.val ? `@${s.val.replace("@", "")}` : <span className="text-zinc-600 font-normal">None</span>}
                    </span>
                  </div>
                ))}
              </div> */}
            </div>
          </div>
        </div>
      </div>

      {/* ─── EDIT PROFILE MODAL / DRAWER ─── */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
            onClick={() => setIsEditing(false)}
          />

          <div className="relative w-full max-w-2xl max-h-[90vh] bg-[#161619] border border-zinc-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-zinc-800 shrink-0">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">Edit Profile</h3>
                <p className="text-xs text-zinc-400">
                  Update your identity and preferences as saved on Aletheia
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="w-8 h-8 rounded-full border border-zinc-700 bg-zinc-800 text-zinc-400 hover:text-white flex items-center justify-center text-sm transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Basic Details */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-yellow-500">
                  Basic Info
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">Name</label>
                    <Input
                      required
                      value={formData.name || ""}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Full Name"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">Username</label>
                    <Input
                      required
                      value={formData.username || ""}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      placeholder="username"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300">Bio</label>
                  <textarea
                    rows={3}
                    value={formData.bio || ""}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Tell everyone a little bit about yourself..."
                    className="w-full rounded-2xl border-2 border-zinc-700 bg-zinc-900/50 p-3 text-sm text-white placeholder:text-zinc-500 focus-visible:border-zinc-400 outline-none resize-none"
                  />
                </div>
              </div>

              {/* Images */}
              <div className="space-y-4 pt-2 border-t border-zinc-800">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-yellow-500">
                  Avatar & Cover Image URLs
                </h4>

                <div className="space-y-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                      <Camera size={13} className="text-yellow-500" />
                      Avatar Image URL
                    </label>
                    <Input
                      value={formData.avatar || ""}
                      onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                      placeholder="https://example.com/avatar.jpg"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                      <Camera size={13} className="text-yellow-500" />
                      Cover Image URL
                    </label>
                    <Input
                      value={formData.coverImage || ""}
                      onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                      placeholder="https://example.com/cover.jpg"
                    />
                  </div>
                </div>
              </div>

              {/* Contact & Location */}
              <div className="space-y-4 pt-2 border-t border-zinc-800">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-yellow-500">
                  Contact & Location
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">Contact Number</label>
                    <Input
                      value={formData.contactNum || ""}
                      onChange={(e) => setFormData({ ...formData, contactNum: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">Location</label>
                    <Input
                      value={formData.location || ""}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="City, Country"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-300">Website URL</label>
                  <Input
                    value={formData.website || ""}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="https://yoursite.com"
                  />
                </div>
              </div>

              {/* Social Handles */}
              <div className="space-y-4 pt-2 border-t border-zinc-800">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-yellow-500">
                  Social Links
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">Twitter / X handle</label>
                    <Input
                      value={formData.socialLinks?.twitter || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          socialLinks: { ...formData.socialLinks, twitter: e.target.value },
                        })
                      }
                      placeholder="@username"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">GitHub username</label>
                    <Input
                      value={formData.socialLinks?.github || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          socialLinks: { ...formData.socialLinks, github: e.target.value },
                        })
                      }
                      placeholder="username"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">LinkedIn handle</label>
                    <Input
                      value={formData.socialLinks?.linkedin || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          socialLinks: { ...formData.socialLinks, linkedin: e.target.value },
                        })
                      }
                      placeholder="in/username"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-300">Instagram handle</label>
                    <Input
                      value={formData.socialLinks?.instagram || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          socialLinks: { ...formData.socialLinks, instagram: e.target.value },
                        })
                      }
                      placeholder="@handle"
                    />
                  </div>
                </div>
              </div>

              {/* Form Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setIsEditing(false)}
                  className="text-zinc-400 hover:text-white"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={updateMutation.isPending}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-6 shadow-lg shadow-yellow-500/20"
                >
                  {updateMutation.isPending ? "Saving changes..." : "Save Profile"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
