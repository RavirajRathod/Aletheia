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

  const submitForm = (values: SignupFormData) => {
    console.log("Signup values:", values);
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
                    data-valid={!fieldState.invalid && !!field.value}
                    placeholder="you@example.com"
                  />
                  <FieldError errors={[fieldState.error]} />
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
        >
          Create Account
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
