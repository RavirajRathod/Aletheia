import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import * as React from "react";
import {
  resetPasswordSchema,
  type ResetPasswordFormData,
} from "@/utils/validations/auth";
import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";
import { useAuthStore } from "@/features/auth/store";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [success, setSuccess] = React.useState(false);

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });
  const resetPasswordMutation = useMutation({
    mutationFn: authService.changePassword,
    onSuccess: () => {
      setSuccess(true);
      // Clear auth tokens since password reset was successful
      useAuthStore.getState().logout();
      setTimeout(() => navigate("/"), 2000);
    },
  });

  const submitForm = (values: ResetPasswordFormData) => {
    resetPasswordMutation.mutate({ newPassword: values.newPassword });
  };

  return (
    <div className="flex flex-col items-center text-center space-y-6 w-full max-w-sm mx-auto">

      {/* Icon */}
      <div
        className="flex items-center justify-center w-14 h-14 rounded-2xl border transition-colors duration-500"
        style={{
          backgroundColor: success ? "rgb(5 46 22 / 0.4)" : "rgb(234 179 8 / 0.1)",
          borderColor: success ? "rgb(34 197 94 / 0.3)" : "rgb(234 179 8 / 0.2)",
        }}
      >
        {success ? (
          /* Checkmark */
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#22c55e"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        ) : (
          /* Shield key */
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
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        )}
      </div>

      {/* Heading */}
      <div className="space-y-2">
        {success ? (
          <>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Password <span className="text-emerald-400">Reset!</span>
            </h1>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Your password has been updated. Redirecting you to sign in…
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              New <span className="text-primary">Password.</span>
            </h1>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Choose a strong password — at least 8 characters with an uppercase
              letter and a number.
            </p>
          </>
        )}
      </div>

      {/* Success state — just show the redirect message */}
      {!success && (
        <form
          onSubmit={form.handleSubmit(submitForm)}
          className="w-full space-y-4 text-left"
        >
          <FieldGroup>
            {/* New password with strength meter */}
            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="new-password">New Password</FieldLabel>
                  <PasswordInput
                    {...field}
                    id="new-password"
                    aria-invalid={fieldState.invalid}
                    data-valid={!fieldState.invalid && !!field.value}
                    placeholder="••••••••"
                    showStrength
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            {/* Confirm new password */}
            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="confirm-new-password">
                    Confirm Password
                  </FieldLabel>
                  <PasswordInput
                    {...field}
                    id="confirm-new-password"
                    aria-invalid={fieldState.invalid}
                    data-valid={!fieldState.invalid && !!field.value}
                    placeholder="••••••••"
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />
          </FieldGroup>

          <Button
            type="submit"
            className="w-full rounded-3xl h-11 text-base font-semibold"
            disabled={resetPasswordMutation.isPending || form.formState.isSubmitting}
          >
            {resetPasswordMutation.isPending ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      )}

      {/* Back link — hidden on success */}
      {!success && (
        <button
          type="button"
          onClick={() => navigate("/verify-otp")}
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
      )}
    </div>
  );
};

export default ResetPassword;
