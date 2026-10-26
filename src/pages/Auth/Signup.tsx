import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { signupSchema, type SignupFormData } from "@/utils/validations/auth";


import { useMutation } from "@tanstack/react-query";
import { authService } from "@/features/auth/services/auth.service";
import { useDebounce } from "@/hooks/useDebounce";

const Signup = () => {
  const navigate = useNavigate();
  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const checkEmailMutation = useMutation({
    mutationFn: authService.checkEmail,
    onSuccess: (data) => {
      if (data.exists) {
        form.setError("email", {
          type: "manual",
          message: "Email already exists",
        });
      } else {
        // clear manual errors if it was previously set as already exists
        if (form.formState.errors.email?.message === "Email already exists") {
          form.clearErrors("email");
        }
      }
    },
  });

  const emailDebounced = useDebounce(async (value: string) => {
    if (value) {
      const isValid = await form.trigger("email");
      if (isValid) {
        checkEmailMutation.mutate(value);
      }
    }
  }, 500);

  const sendOtpMutation = useMutation({
    mutationFn: authService.sendSignupOtp,
  });

  const submitForm = (values: SignupFormData) => {
    // Exclude confirmPassword from the request payload
    const signupData = {
      name: values.fullName,
      username: values.username,
      email: values.email,
      password: values.password,
    };
    sendOtpMutation.mutate(
      { email: values.email },
      {
        onSuccess: () => {
          navigate("/verify-otp", {
            state: {
              email: values.email,
              flow: "signup",
              signupData,
            },
          });
        },
      }
    );
  };

  return (
    <div className="flex flex-col items-center text-center space-y-6 w-full max-w-sm mx-auto">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Create <span className="text-primary">Account.</span>
        </h1>
        <p className="text-zinc-400">
          Begin your journey into curated archives
        </p>
      </div>

      <form
        onSubmit={form.handleSubmit(submitForm)}
        className="w-full space-y-4 text-left"
      >
        <FieldGroup>
          {/* Full Name */}
          <Controller
            name="fullName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="fullName">Full Name</FieldLabel>
                <Input
                  {...field}
                  id="fullName"
                  type="text"
                  maxLength={50}
                  aria-invalid={fieldState.invalid}
                  data-valid={!fieldState.invalid && !!field.value}
                  placeholder="Julian Vane"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Username + Email side by side */}
          <div className="flex gap-3">
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex-1">
                  <FieldLabel htmlFor="username">Username</FieldLabel>
                  <Input
                    {...field}
                    id="username"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    data-valid={!fieldState.invalid && !!field.value}
                    placeholder="jv_editorial"
                  />
                  <FieldError errors={[fieldState.error]} />
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid} className="flex-1">
                  <FieldLabel htmlFor="signup-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="signup-email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    data-valid={!fieldState.invalid && !!field.value && !checkEmailMutation.isPending}
                    placeholder="you@example.com"
                    onChange={(e) => {
                      field.onChange(e);
                      if (fieldState.error?.message === "Email already exists") {
                        form.clearErrors("email");
                      }
                      emailDebounced(e.target.value);
                    }}
                    onBlur={() => {
                      field.onBlur();
                    }}
                  />
                  {checkEmailMutation.isPending ? (
                    <span className="text-[0.8rem] text-zinc-400 mt-1 block">Checking...</span>
                  ) : (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          {/* Password */}
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="signup-password">Password</FieldLabel>
                <PasswordInput
                  {...field}
                  id="signup-password"
                  aria-invalid={fieldState.invalid}
                  data-valid={!fieldState.invalid && !!field.value}
                  placeholder="••••••••"
                  showStrength
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Confirm Password */}
          <Controller
            name="confirmPassword"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
                <PasswordInput
                  {...field}
                  id="confirmPassword"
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
          disabled={sendOtpMutation.isPending || checkEmailMutation.isPending}
        >
          {sendOtpMutation.isPending ? "Sending OTP..." : "Create Account"}
        </Button>
      </form>

      <div className="text-sm text-zinc-400">
        Already have an account?{" "}
        <span
          onClick={() => navigate("/")}
          className="text-primary hover:underline cursor-pointer font-medium"
        >
          Sign in
        </span>
      </div>

      <div className="relative flex items-center w-full">
        <div className="flex-grow border-t border-zinc-500/30"></div>
        <span className="flex-shrink mx-4 text-zinc-500 text-xs font-bold uppercase tracking-widest">
          or
        </span>
        <div className="flex-grow border-t border-zinc-500/30"></div>
      </div>

      <div className="flex justify-around w-full">
        <Button
          variant="white"
          className="rounded-[10px] px-6 font-bold"
        >
          Google
        </Button>
        <Button
          variant="white"
          className="rounded-[10px] px-6 font-bold"
        >
          Apple
        </Button>
      </div>
    </div>
  );
};

export default Signup;
