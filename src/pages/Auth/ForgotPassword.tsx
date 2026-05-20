import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from "@/utils/validations/auth";
import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: { email: "" },
  });

  const forgotPasswordMutation = useMutation({
    mutationFn: authService.forgotPassword,
    onSuccess: (_, variables) => {
      // Navigate to OTP page, pass email via state so OTP page can display it
      navigate("/verify-otp", { state: { email: variables.email } });
    },
  });

  const submitForm = (values: ForgotPasswordFormData) => {
    forgotPasswordMutation.mutate(values);
  };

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
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      </div>

      {/* Heading */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Forgot <span className="text-primary">Password?</span>
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed">
          No worries — enter your email and we'll send you a reset code.
        </p>
      </div>

      {/* Form */}
      <form
        onSubmit={form.handleSubmit(submitForm)}
        className="w-full space-y-4 text-left"
      >
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="forgot-email">Email Address</FieldLabel>
                <Input
                  {...field}
                  id="forgot-email"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  data-valid={!fieldState.invalid && !!field.value}
                  placeholder="name@example.com"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>

        <Button
          type="submit"
          className="w-full rounded-3xl h-11 text-base font-semibold"
          disabled={forgotPasswordMutation.isPending || form.formState.isSubmitting}
        >
          {forgotPasswordMutation.isPending ? "Sending..." : "Send Reset Code"}
        </Button>
      </form>

      {/* Back to login */}
      <button
        type="button"
        onClick={() => navigate("/")}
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
        Back to Sign In
      </button>
    </div>
  );
};

export default ForgotPassword;
