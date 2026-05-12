import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import * as z from "zod";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login = () => {
  const navigate = useNavigate();
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const submitForm = (values: LoginFormData) => {
    console.log("Form values:", values);
  };

  return (
    <div className="flex flex-col items-center text-center space-y-6 w-full max-w-sm mx-auto">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Welcome <span className="text-primary">Back.</span>
        </h1>
        <p className="text-zinc-400">
          Enter your credentials to access your account
        </p>
      </div>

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
                <FieldLabel htmlFor="email">Email Address</FieldLabel>
                <Input
                  {...field}
                  id="email"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  data-valid={!fieldState.invalid && !!field.value}
                  placeholder="name@example.com"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  {...field}
                  id="password"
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
          Sign In
        </Button>
      </form>

      <div className="text-sm text-zinc-400">
        Don't have an account?{" "}
        <span
          onClick={() => navigate("/signup")}
          className="text-primary hover:underline cursor-pointer font-medium"
        >
          Sign up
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
          className="rounded-[10px] px-6 font-bold "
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

export default Login;
