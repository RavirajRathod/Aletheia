import React, { useState } from "react";
import {
  Settings as SettingsIcon,
  Shield,
  Bell,
  Globe,
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  ChevronRight,
  CheckCircle2,
  Loader2,
  AlertTriangle,
  RefreshCw,
} from "lucide-react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";
import { profileService } from "@/features/profile/services/profile.service";
import { useAuthStore } from "@/features/auth/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema, type ResetPasswordFormData } from "@/utils/validations/auth";
import { OtpInput } from "@/components/ui/otp-input";
import { toast } from "react-toastify";

// ─── Types ──────────────────────────────────────────────────────────────────

type PasswordResetStep = "idle" | "sending-otp" | "otp-sent" | "otp-verified";

// ─── Section Wrapper ─────────────────────────────────────────────────────────

const SettingsSection = ({
  icon,
  title,
  description,
  children,
  className = "",
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`bg-zinc-900/60 border border-white/8 rounded-2xl overflow-hidden flex flex-col ${className}`}>
    <div className="flex items-center gap-3 px-6 py-5 border-b border-white/8">
      <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
        {icon}
      </div>
      <div>
        <h2 className="text-sm font-semibold text-white">{title}</h2>
        <p className="text-xs text-zinc-500">{description}</p>
      </div>
    </div>
    <div className="p-6">{children}</div>
  </div>
);

// ─── Toggle Row ──────────────────────────────────────────────────────────────

const ToggleRow = ({
  label,
  description,
  checked,
  onChange,
  disabled = false,
  status,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  disabled?: boolean;
  status?: React.ReactNode;
}) => (
  <div className="flex items-center justify-between gap-4 py-3">
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2">
        <p className="text-sm font-medium text-white">{label}</p>
        {status}
      </div>
      {description && <p className="text-xs text-zinc-500 mt-0.5">{description}</p>}
    </div>
    <button
      type="button"
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={[
        "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 disabled:opacity-50",
        checked ? "bg-primary" : "bg-zinc-700",
      ].join(" ")}
      role="switch"
      aria-checked={checked}
    >
      <span
        className={[
          "pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-lg transform transition-transform duration-200",
          checked ? "translate-x-4" : "translate-x-0",
        ].join(" ")}
      />
    </button>
  </div>
);

const OTP_LENGTH = 6;

// ─── Main Settings Component ─────────────────────────────────────────────────

const Settings = () => {
  const user = useAuthStore((s) => s.user);
  const queryClient = useQueryClient();

  // ── Profile Query ────────────────────────────────────────────────────────
  const { data: profile, isLoading: isProfileLoading } = useQuery({
    queryKey: ["myProfile"],
    queryFn: () => profileService.getMyProfile(),
  });

  // ── Privacy State with 2s Debounce ───────────────────────────────────────
  const [isPrivate, setIsPrivate] = useState<boolean>(false);
  const [isDebouncing, setIsDebouncing] = useState<boolean>(false);
  const debounceTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync state when profile is loaded
  React.useEffect(() => {
    if (profile && !debounceTimerRef.current && !updatePrivacyMutation.isPending) {
      setIsPrivate(!!profile.isPrivate);
    }
  }, [profile?.isPrivate]);

  // Clean up debounce timer on unmount
  React.useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  // ── Privacy Update Mutation ─────────────────────────────────────────────
  const updatePrivacyMutation = useMutation({
    mutationFn: (newIsPrivate: boolean) =>
      profileService.updateProfile({ isPrivate: newIsPrivate }),
    onSuccess: (updatedProfile) => {
      setIsDebouncing(false);
      queryClient.setQueryData(["myProfile"], updatedProfile);
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
    },
    onError: (err: any, variables) => {
      setIsDebouncing(false);
      setIsPrivate(!variables);
      const msg = err.response?.data?.message || "Failed to update account privacy";
      toast.error(msg);
    },
  });

  const handleTogglePrivate = (checked: boolean) => {
    setIsPrivate(checked);
    setIsDebouncing(true);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      debounceTimerRef.current = null;
      updatePrivacyMutation.mutate(checked);
    }, 2000);
  };

  // ── Website Settings State ──────────────────────────────────────────────
  const [notifications, setNotifications] = useState({
    emailDigest: true,
    mentions: true,
    newFollowers: false,
    weeklyRecap: true,
  });
  const [privacy, setPrivacy] = useState({
    showEmail: false,
    showActivity: true,
  });

  // ── Password Reset State ────────────────────────────────────────────────
  const [step, setStep] = useState<PasswordResetStep>("idle");
  const [otpValue, setOtpValue] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpSubmitted, setOtpSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [showOtpSuccess, setShowOtpSuccess] = useState(false);
  const countdownRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const startCountdown = () => {
    if (countdownRef.current) clearTimeout(countdownRef.current);
    setCountdown(60);
    const tick = () => {
      setCountdown((c) => {
        if (c <= 1) return 0;
        countdownRef.current = setTimeout(tick, 1000);
        return c - 1;
      });
    };
    countdownRef.current = setTimeout(tick, 1000);
  };

  // ── Password form ───────────────────────────────────────────────────────
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordForm = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onChange",
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  // ── Mutations ───────────────────────────────────────────────────────────

  const sendOtpMutation = useMutation({
    mutationFn: authService.sendSettingsResetOtp,
    onSuccess: () => {
      setStep("otp-sent");
      setOtpValue("");
      setOtpError(null);
      setOtpSubmitted(false);
      startCountdown();
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || "Failed to send OTP";
      toast.error(msg);
      setStep("idle");
    },
  });

  const verifyOtpMutation = useMutation({
    mutationFn: (otp: string) => authService.verifySettingsResetOtp(otp),
    onSuccess: () => {
      setShowOtpSuccess(true);
      setTimeout(() => {
        setShowOtpSuccess(false);
        setStep("otp-verified");
        passwordForm.reset();
      }, 800);
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || "Invalid or expired OTP";
      setOtpError(msg);
      setOtpSubmitted(true);
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: (newPassword: string) => authService.resetPassword(newPassword),
    onSuccess: () => {
      toast.success("Password updated successfully!");
      setStep("idle");
      passwordForm.reset();
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || "Failed to update password";
      toast.error(msg);
    },
  });

  // ── Handlers ────────────────────────────────────────────────────────────

  const handleSendOtp = () => {
    setStep("sending-otp");
    sendOtpMutation.mutate();
  };

  const handleVerifyOtp = () => {
    if (otpValue.length < OTP_LENGTH) return;
    setOtpSubmitted(true);
    setOtpError(null);
    verifyOtpMutation.mutate(otpValue);
  };

  const handleResendOtp = () => {
    setOtpValue("");
    setOtpError(null);
    setOtpSubmitted(false);
    sendOtpMutation.mutate();
    startCountdown();
  };

  const handleCancel = () => {
    setStep("idle");
    setOtpValue("");
    setOtpError(null);
    setOtpSubmitted(false);
    setShowOtpSuccess(false);
    passwordForm.reset();
    if (countdownRef.current) clearTimeout(countdownRef.current);
    setCountdown(0);
  };

  const onPasswordSubmit = (values: ResetPasswordFormData) => {
    resetPasswordMutation.mutate(values.newPassword);
  };

  const newPw = passwordForm.watch("newPassword") || "";
  const confirmPw = passwordForm.watch("confirmPassword") || "";

  return (
    <div className="min-h-full bg-background">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 border-b border-white/8">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <SettingsIcon size={18} />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Settings</h1>
        </div>
        <p className="text-sm text-zinc-500 ml-12">
          Manage your account preferences and security
        </p>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

        {/* ── Notifications ───────────────────────────────────────────── */}
        <SettingsSection
          icon={<Bell size={16} />}
          title="Notifications"
          description="Control what you hear about"
        >
          <div className="divide-y divide-white/6">
            <ToggleRow
              label="Email digest"
              description="Daily summary of activity on your posts"
              checked={notifications.emailDigest}
              onChange={(v) => setNotifications((n) => ({ ...n, emailDigest: v }))}
            />
            <ToggleRow
              label="Mentions"
              description="When someone mentions you in a post"
              checked={notifications.mentions}
              onChange={(v) => setNotifications((n) => ({ ...n, mentions: v }))}
            />
            <ToggleRow
              label="New followers"
              description="When someone starts following you"
              checked={notifications.newFollowers}
              onChange={(v) => setNotifications((n) => ({ ...n, newFollowers: v }))}
            />
            <ToggleRow
              label="Weekly recap"
              description="A summary of your week every Sunday"
              checked={notifications.weeklyRecap}
              onChange={(v) => setNotifications((n) => ({ ...n, weeklyRecap: v }))}
            />
          </div>
        </SettingsSection>

        {/* ── Privacy ─────────────────────────────────────────────────── */}
        <SettingsSection
          icon={<Globe size={16} />}
          title="Privacy"
          description="Decide what others can see"
        >
          <div className="divide-y divide-white/6">
            <ToggleRow
              label="Private account"
              description="Only approved followers can see your profile and posts"
              checked={isPrivate}
              onChange={handleTogglePrivate}
              disabled={isProfileLoading}
              status={
                isDebouncing ? (
                  <span className="text-[10px] text-amber-400 font-medium bg-amber-400/10 px-1.5 py-0.5 rounded border border-amber-400/20">
                    Updating in 2s…
                  </span>
                ) : updatePrivacyMutation.isPending ? (
                  <span className="text-[10px] text-primary font-medium bg-primary/10 px-1.5 py-0.5 rounded border border-primary/20 flex items-center gap-1">
                    <Loader2 size={10} className="animate-spin" /> Saving…
                  </span>
                ) : null
              }
            />
            <ToggleRow
              label="Show email on profile"
              description="Allow others to see your email address"
              checked={privacy.showEmail}
              onChange={(v) => setPrivacy((p) => ({ ...p, showEmail: v }))}
            />
            <ToggleRow
              label="Show activity status"
              description="Let others see when you were last active"
              checked={privacy.showActivity}
              onChange={(v) => setPrivacy((p) => ({ ...p, showActivity: v }))}
            />
          </div>
        </SettingsSection>

        {/* ── Security / Change Password ──────────────────────────────── */}
        <SettingsSection
          icon={<Shield size={16} />}
          title="Security"
          description="Manage your password and account security"
        >
          {/* ── idle ── */}
          {step === "idle" && (
            <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-zinc-800/40 border border-white/8">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-zinc-700/60 flex items-center justify-center">
                  <KeyRound size={16} className="text-zinc-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Password</p>
                  <p className="text-xs text-zinc-500">Secure your account with a strong password</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleSendOtp}
                className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors px-3 py-1.5 rounded-lg hover:bg-primary/10"
              >
                Change
                <ChevronRight size={13} />
              </button>
            </div>
          )}

          {/* ── sending-otp ── */}
          {step === "sending-otp" && (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <Loader2 size={28} className="text-primary animate-spin" />
              <p className="text-sm text-zinc-400">
                Sending OTP to <span className="text-white font-medium">{user?.email}</span>…
              </p>
            </div>
          )}

          {/* ── otp-sent ── */}
          {step === "otp-sent" && (
            <div className="space-y-5">
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-1">
                  <Lock size={20} className="text-primary" />
                </div>
                <p className="text-sm font-semibold text-white">Check your email</p>
                <p className="text-xs text-zinc-400 max-w-xs leading-relaxed">
                  We sent a 6-digit code to{" "}
                  <span className="text-white font-medium">{user?.email}</span>. Enter it below.
                </p>
              </div>

              <div className="flex flex-col items-center gap-3">
                <OtpInput
                  length={OTP_LENGTH}
                  value={otpValue}
                  error={otpSubmitted && !!otpError}
                  success={showOtpSuccess}
                  onChange={(v) => {
                    setOtpValue(v);
                    if (otpSubmitted) {
                      setOtpSubmitted(false);
                      setOtpError(null);
                    }
                  }}
                />
                {otpError && (
                  <div className="flex items-center gap-1.5 text-xs text-red-400">
                    <AlertTriangle size={12} />
                    {otpError}
                  </div>
                )}
                {showOtpSuccess && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2 size={12} />
                    OTP verified!
                  </div>
                )}
              </div>

              {/* Progress dots */}
              <div className="flex items-center justify-center gap-1.5">
                {Array.from({ length: OTP_LENGTH }).map((_, i) => (
                  <span
                    key={i}
                    className="block rounded-full transition-all duration-300"
                    style={{
                      width: i < otpValue.length ? "20px" : "6px",
                      height: "4px",
                      backgroundColor:
                        i < otpValue.length
                          ? "var(--color-primary, #facc15)"
                          : "rgba(255,255,255,0.15)",
                    }}
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white border border-white/10 hover:border-zinc-600 transition-all duration-200"
                >
                  Cancel
                </button>
                <Button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={otpValue.length < OTP_LENGTH || verifyOtpMutation.isPending || showOtpSuccess}
                  className="flex-1 rounded-xl h-10 text-sm font-semibold"
                >
                  {verifyOtpMutation.isPending ? (
                    <span className="flex items-center gap-2"><Loader2 size={14} className="animate-spin" /> Verifying…</span>
                  ) : "Verify Code"}
                </Button>
              </div>

              <p className="text-xs text-zinc-500 text-center">
                Didn't receive it?{" "}
                {countdown > 0 ? (
                  <span className="text-zinc-400">
                    Resend in{" "}
                    <span className="text-white tabular-nums font-medium">
                      0:{String(countdown).padStart(2, "0")}
                    </span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={sendOtpMutation.isPending}
                    className="text-primary hover:underline font-medium cursor-pointer disabled:opacity-50"
                  >
                    {sendOtpMutation.isPending ? (
                      <span className="flex items-center gap-1 inline-flex">
                        <RefreshCw size={10} className="animate-spin" /> Sending…
                      </span>
                    ) : "Resend code"}
                  </button>
                )}
              </p>
            </div>
          )}

          {/* ── otp-verified (new password form) ── */}
          {step === "otp-verified" && (
            <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-5">
              <div className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400">
                <CheckCircle2 size={14} className="shrink-0" />
                Email verified! Set your new password below.
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400" htmlFor="settings-new-password">
                  New Password
                </label>
                <div className="relative">
                  <Input
                    id="settings-new-password"
                    type={showNew ? "text" : "password"}
                    placeholder="Min. 8 chars, 1 uppercase, 1 number"
                    className="bg-zinc-800/60 border-white/10 text-white placeholder:text-zinc-600 pr-10 h-10 text-sm"
                    {...passwordForm.register("newPassword")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowNew((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                    tabIndex={-1}
                    aria-label={showNew ? "Hide password" : "Show password"}
                  >
                    {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {passwordForm.formState.errors.newPassword && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertTriangle size={11} />
                    {passwordForm.formState.errors.newPassword.message}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-400" htmlFor="settings-confirm-password">
                  Confirm Password
                </label>
                <div className="relative">
                  <Input
                    id="settings-confirm-password"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Re-enter your new password"
                    className="bg-zinc-800/60 border-white/10 text-white placeholder:text-zinc-600 pr-10 h-10 text-sm"
                    {...passwordForm.register("confirmPassword")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                    tabIndex={-1}
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                  >
                    {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {passwordForm.formState.errors.confirmPassword && (
                  <p className="text-xs text-red-400 flex items-center gap-1">
                    <AlertTriangle size={11} />
                    {passwordForm.formState.errors.confirmPassword.message}
                  </p>
                )}

                {/* Match indicator — only show green when they match */}
                {confirmPw && newPw === confirmPw && (
                  <p className="text-xs text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 size={11} /> Passwords match
                  </p>
                )}
              </div>

              {/* Strength hints */}
              <div className="flex gap-4">
                {[
                  { label: "8+ chars", ok: newPw.length >= 8 },
                  { label: "Uppercase", ok: /[A-Z]/.test(newPw) },
                  { label: "Number", ok: /[0-9]/.test(newPw) },
                ].map((c) => (
                  <div key={c.label} className="flex items-center gap-1 text-xs">
                    <span className={c.ok ? "text-emerald-400" : "text-zinc-600"}>
                      {c.ok ? "✓" : "○"}
                    </span>
                    <span className={c.ok ? "text-zinc-300" : "text-zinc-600"}>{c.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="flex-1 px-4 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:text-white border border-white/10 hover:border-zinc-600 transition-all duration-200"
                >
                  Cancel
                </button>
                <Button
                  type="submit"
                  disabled={!passwordForm.formState.isValid || resetPasswordMutation.isPending}
                  className="flex-1 rounded-xl h-10 text-sm font-semibold"
                >
                  {resetPasswordMutation.isPending ? (
                    <span className="flex items-center gap-2"><Loader2 size={14} className="animate-spin" /> Saving…</span>
                  ) : "Save Password"}
                </Button>
              </div>
            </form>
          )}
        </SettingsSection>

        {/* ── Danger Zone ────────────────────────────────────────────── */}
        <div className="bg-red-500/5 border border-red-500/15 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-6 py-5 border-b border-red-500/15">
            <div className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0">
              <AlertTriangle size={16} className="text-red-400" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-red-400">Danger Zone</h2>
              <p className="text-xs text-zinc-500">Irreversible and destructive actions</p>
            </div>
          </div>
          <div className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-white">Delete account</p>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Permanently delete your account and all its data. This cannot be undone.
                </p>
              </div>
              <button
                type="button"
                className="shrink-0 px-4 py-2 rounded-xl text-xs font-semibold text-red-400 border border-red-500/30 hover:bg-red-500/10 transition-all duration-200"
              >
                Delete
              </button>
            </div>
          </div>
        </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;
