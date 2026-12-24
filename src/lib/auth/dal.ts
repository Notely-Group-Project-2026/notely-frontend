import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { AUTH_ROUTES } from "@/constants/navigation";
import { backendFetch, type User } from "./api";
import { getAccessToken } from "./session";

/**
 * Data access layer: the authoritative session check. The proxy only does an optimistic
 * check on the cookie, this asks the backend to validate the token.
 * Cookies cannot be modified while rendering, so a rejected session redirects to /login,
 * where the proxy clears the stale cookies.
 */
export const getCurrentUser = cache(async (): Promise<User> => {
  const accessToken = await getAccessToken();
  if (!accessToken) redirect(AUTH_ROUTES.login);

  const result = await backendFetch<User>("/api/auth/me/", { accessToken });
  if (!result.ok) redirect(AUTH_ROUTES.login);

  const { id, username, email } = result.data;
  return { id, username, email };
});
