"use server";

import { redirect } from "next/navigation";

import { AUTH_ROUTES, DASHBOARD_ROUTE } from "@/constants/navigation";
import { backendFetch, type TokenPair } from "./api";
import type { FormState } from "./form-state";
import { PASSWORD_RULES } from "./password-rules";
import { clearSessionCookies, setSessionCookies } from "./session";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value : "";
}

export async function login(_prev: FormState, formData: FormData): Promise<FormState> {
  const username = readField(formData, "username").trim();
  const password = readField(formData, "password");
  const values = { username };

  const fieldErrors: Record<string, string[]> = {};
  if (!username) fieldErrors.username = ["Username is required."];
  if (!password) fieldErrors.password = ["Password is required."];
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors, values };

  const result = await backendFetch<TokenPair>("/api/auth/login/", {
    method: "POST",
    body: { username, password },
  });
  if (!result.ok) {
    // The backend answers 401 {detail} for bad credentials; show our own wording.
    const formError =
      result.error.status === 401 ? "Invalid username or password." : result.error.formError;
    return { fieldErrors: result.error.fieldErrors, formError, values };
  }

  await setSessionCookies(result.data);
  redirect(DASHBOARD_ROUTE);
}

export async function register(_prev: FormState, formData: FormData): Promise<FormState> {
  const username = readField(formData, "username").trim();
  const email = readField(formData, "email").trim();
  const password = readField(formData, "password");
  const confirmPassword = readField(formData, "confirmPassword");
  const values = { username, email };

  const fieldErrors: Record<string, string[]> = {};
  if (!username) fieldErrors.username = ["Username is required."];
  if (!EMAIL_PATTERN.test(email)) fieldErrors.email = ["Enter a valid email address."];
  if (!PASSWORD_RULES.every((rule) => rule.test(password))) {
    fieldErrors.password = ["Password does not meet all requirements."];
  }
  if (password !== confirmPassword) {
    fieldErrors.confirmPassword = ["Passwords do not match."];
  }
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors, values };

  // The register endpoint returns the user together with a token pair.
  const result = await backendFetch<TokenPair>("/api/auth/register/", {
    method: "POST",
    body: { username, email, password },
  });
  if (!result.ok) return { ...result.error, values };

  await setSessionCookies(result.data);
  redirect(DASHBOARD_ROUTE);
}

export async function logout(): Promise<void> {
  // The backend has no token blacklist, so logging out only drops the cookies.
  await clearSessionCookies();
  redirect(AUTH_ROUTES.login);
}
