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
import * as z from "zod";

const signupSchema = z
  .object({
    fullName: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name must be 50 characters or fewer")
      .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters")
      .max(20, "Username must be 20 characters or fewer")
      .regex(/^[a-zA-Z0-9_]+$/, "Username can only contain letters, numbers, and underscores"),
    email: z.string().email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SignupFormData = z.infer<typeof signupSchema>;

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
                <Input
                  {...field}
                  id="signup-password"
                  type="password"
                  aria-invalid={fieldState.invalid}
                  data-valid={!fieldState.invalid && !!field.value}
                  placeholder="••••••••"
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
                <Input
                  {...field}
                  id="confirmPassword"
                  type="password"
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
