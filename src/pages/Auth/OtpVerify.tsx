import * as React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OtpInput } from "@/components/ui/otp-input";
import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";
import { otpSchema, type OtpFormData } from "@/utils/validations/auth";
import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";
import type { SignupRequest } from "@/features/auth/types";

const OTP_LENGTH = 6;

const OtpVerify = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as { email?: string; flow?: string; signupData?: SignupRequest } | null;
  const email = state?.email ?? "";
  const flow = state?.flow ?? "forgot-password";
  const signupData = state?.signupData;

  // Resend countdown
  const [countdown, setCountdown] = React.useState(60);
  const [canResend, setCanResend] = React.useState(false);

  React.useEffect(() => {
    if (countdown <= 0) {
      setCanResend(true);
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const resendForgotPasswordMutation = useMutation({
    mutationFn: authService.forgotPassword,
  });

  const resendSignupOtpMutation = useMutation({
    mutationFn: authService.sendSignupOtp,
  });

  const handleResend = () => {
    setCanResend(false);
    setCountdown(60);
    if (flow === "signup") {
      resendSignupOtpMutation.mutate({ email });
    } else {
      resendForgotPasswordMutation.mutate({ email });
    }
  };

  const signupMutation = useMutation({
    mutationFn: authService.signup,
    onSuccess: () => {
      // Successfully created account and logged in (via response interceptor), navigate to home
      navigate("/home");
    },
  });

  const verifySignupOtpMutation = useMutation({
    mutationFn: authService.verifySignupOtp,
    onSuccess: () => {
      if (signupData) {
        signupMutation.mutate(signupData);
      }
    },
    onError: () => {
      setSubmitted(true);
    },
  });

  const verifyForgotPasswordOtpMutation = useMutation({
    mutationFn: authService.verifyOtp,
    onSuccess: () => {
      // Navigate to reset password page, carry email forward
      navigate("/reset-password", { state: { email } });
    },
    onError: () => {
      setSubmitted(true);
    },
  });

  const [submitted, setSubmitted] = React.useState(false);

  const form = useForm<OtpFormData>({
    resolver: zodResolver(otpSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
    defaultValues: { otp: "" },
  });

  const submitForm = (values: OtpFormData) => {
    if (flow === "signup") {
      verifySignupOtpMutation.mutate({ email, otp: values.otp });
    } else {
      verifyForgotPasswordOtpMutation.mutate({ email, otp: values.otp });
    }
  };

  const otpValue = form.watch("otp");

  const isPending =
    verifyForgotPasswordOtpMutation.isPending ||
    verifySignupOtpMutation.isPending ||
    signupMutation.isPending;

  return (
    <div className="flex flex-col items-center text-center space-y-6 w-full max-w-sm mx-auto">
      {/* Icon */}
      <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary"
        >
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      </div>

      {/* Heading */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Verify <span className="text-primary">Code.</span>
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed">
          We sent a 6-digit code to
          {email ? (
            <>
              {" "}
              <span className="text-white font-medium">{email}</span>
            </>
          ) : (
            " your email"
          )}
          . Enter it below.
        </p>
      </div>

      {/* OTP Form */}
      <form
        onSubmit={form.handleSubmit(submitForm)}
        className="w-full space-y-6"
      >
        <Controller
          name="otp"
          control={form.control}
          render={({ field, fieldState }) => (
            <div className="flex flex-col items-center gap-3">
              <OtpInput
                length={OTP_LENGTH}
                value={field.value}
                error={submitted && fieldState.invalid}
                success={submitted && !fieldState.invalid && field.value.length === OTP_LENGTH}
                onChange={(otp) => {
                  field.onChange(otp);
                  // Reset submitted state when user edits after a failed attempt
                  if (submitted) setSubmitted(false);
                }}
              />
              {submitted && fieldState.error && (
                <FieldError className="text-center">
                  {fieldState.error.message}
                </FieldError>
              )}
            </div>
          )}
        />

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

        <Button
          type="submit"
          className="w-full rounded-3xl h-11 text-base font-semibold"
          disabled={otpValue.length < OTP_LENGTH || isPending || form.formState.isSubmitting}
        >
          {signupMutation.isPending
            ? "Creating Account..."
            : isPending
            ? "Verifying..."
            : "Verify Code"}
        </Button>
      </form>

      {/* Resend */}
      <div className="text-sm text-zinc-400">
        Didn't receive it?{" "}
        {canResend ? (
          <button
            type="button"
            onClick={handleResend}
            className="text-primary hover:underline font-medium cursor-pointer"
          >
            Resend code
          </button>
        ) : (
          <span className="text-zinc-500">
             Resend in{" "}
            <span className="text-white tabular-nums font-medium">
              0:{String(countdown).padStart(2, "0")}
            </span>
          </span>
        )}
      </div>

      {/* Back */}
      <button
        type="button"
        onClick={() => navigate(flow === "signup" ? "/signup" : "/forgot-password")}
        className="flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white transition-colors duration-200 group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="group-hover:-translate-x-0.5 transition-transform duration-200"
        >
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
        Back
      </button>
    </div>
  );
};

export default OtpVerify;
