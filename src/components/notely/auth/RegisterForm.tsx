"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { CheckIcon, CircleIcon } from "lucide-react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { AuthCard } from "@/components/notely/auth/AuthCard";
import { FormField } from "@/components/notely/auth/FormField";
import { PasswordInput } from "@/components/notely/auth/PasswordInput";
import { SubmitButton } from "@/components/notely/auth/SubmitButton";
import { AUTH_ROUTES } from "@/constants/navigation";
import { register } from "@/lib/auth/actions";
import { initialFormState } from "@/lib/auth/form-state";
import { PASSWORD_RULES } from "@/lib/auth/password-rules";

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initialFormState);
  const { fieldErrors, formError, values } = state;

  // Controlled only for the live checklist; the action still reads the values from FormData.
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const mismatch = confirmPassword !== "" && confirmPassword !== password;
  const confirmErrors = mismatch ? ["Passwords do not match."] : fieldErrors.confirmPassword;

  return (
    <AuthCard title="Create your account" description="Start turning sound into sheet music.">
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
        <FormField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          defaultValue={values.email}
          errors={fieldErrors.email}
        />

        <FormField name="password" label="Password" errors={fieldErrors.password}>
          <PasswordInput
            id="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby="password-rules"
          />
        </FormField>
        <ul id="password-rules" className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
          {PASSWORD_RULES.map(({ id, label, test }) => {
            const met = test(password);
            return (
              <li
                key={id}
                className={`flex items-center gap-1.5 ${met ? "text-foreground" : "text-muted-foreground"}`}
              >
                {met ? <CheckIcon className="size-3" /> : <CircleIcon className="size-3" />}
                {label}
              </li>
            );
          })}
        </ul>

        <FormField name="confirmPassword" label="Confirm password" errors={confirmErrors}>
          <PasswordInput
            id="confirmPassword"
            name="confirmPassword"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            aria-invalid={Boolean(confirmErrors)}
            aria-describedby={confirmErrors ? "confirmPassword-error" : undefined}
          />
        </FormField>

        <SubmitButton pending={pending}>Create account</SubmitButton>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href={AUTH_ROUTES.login} className="font-medium text-foreground underline underline-offset-4">
            Log in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
