"use client";

import { useActionState } from "react";
import Link from "next/link";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { AuthCard } from "@/components/notely/auth/AuthCard";
import { FormField } from "@/components/notely/auth/FormField";
import { PasswordInput } from "@/components/notely/auth/PasswordInput";
import { SubmitButton } from "@/components/notely/auth/SubmitButton";
import { AUTH_ROUTES } from "@/constants/navigation";
import { login } from "@/lib/auth/actions";
import { initialFormState } from "@/lib/auth/form-state";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initialFormState);
  const { fieldErrors, formError, values } = state;

  return (
    <AuthCard title="Welcome back" description="Log in to your Notely account.">
      <form action={action} noValidate className="grid gap-4">
        {formError && (
          <Alert variant="destructive">
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}

        <FormField
          name="username"
          label="Username"
          autoComplete="username"
          defaultValue={values.username}
          errors={fieldErrors.username}
        />
        <FormField name="password" label="Password" errors={fieldErrors.password}>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="current-password"
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={fieldErrors.password ? "password-error" : undefined}
          />
        </FormField>

        <SubmitButton pending={pending}>Log in</SubmitButton>

        <p className="text-center text-sm text-muted-foreground">
          No account yet?{" "}
          <Link href={AUTH_ROUTES.register} className="font-medium text-foreground underline underline-offset-4">
            Register
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
