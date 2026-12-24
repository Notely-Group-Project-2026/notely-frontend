import { NextResponse, type NextRequest } from "next/server";

import { AUTH_ROUTES, DASHBOARD_ROUTE, GUEST_ONLY_PATHS, PRIVATE_PATH_PREFIXES } from "@/constants/navigation";
import { ACCESS_COOKIE, REFRESH_COOKIE, isTokenFresh, tokenCookieOptions } from "@/lib/auth/tokens";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

/** Exchanges the refresh token for a new access token; null if the backend rejects it. */
async function refreshAccessToken(refresh: string): Promise<string | null> {
  try {
    const response = await fetch(`${BACKEND_URL}/api/auth/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
      cache: "no-store",
    });
    if (!response.ok) return null;
    const body: unknown = await response.json();
    const access = (body as { access?: unknown }).access;
    return typeof access === "string" ? access : null;
  } catch {
    return null;
  }
}

function redirectTo(request: NextRequest, pathname: string): NextResponse {
  return NextResponse.redirect(new URL(pathname, request.url));
}

/**
 * Optimistic session gate: only checks token expiry (no signature check) and silently
 * refreshes an expired access token. The backend still validates every token it receives.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPrivate = PRIVATE_PATH_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
  const isGuestOnly = GUEST_ONLY_PATHS.includes(pathname);

  const access = request.cookies.get(ACCESS_COOKIE)?.value;
  const refresh = request.cookies.get(REFRESH_COOKIE)?.value;

  let isAuthenticated = isTokenFresh(access);
  let newAccess: string | null = null;

  if (!isAuthenticated && isTokenFresh(refresh)) {
    newAccess = await refreshAccessToken(refresh);
    isAuthenticated = newAccess !== null;
  }

  // Drops stale cookies so a dead session doesn't keep triggering refresh attempts.
  const clearIfDead = (response: NextResponse) => {
    if (!isAuthenticated && (access || refresh)) {
      response.cookies.delete(ACCESS_COOKIE);
      response.cookies.delete(REFRESH_COOKIE);
    }
    return response;
  };

  if (isPrivate && !isAuthenticated) {
    return clearIfDead(redirectTo(request, AUTH_ROUTES.login));
  }

  // Update the request cookies first and forward its headers, so the page rendered for this
  // very request already sees the new token.
  if (newAccess) request.cookies.set(ACCESS_COOKIE, newAccess);

  const response =
    isGuestOnly && isAuthenticated
      ? redirectTo(request, DASHBOARD_ROUTE)
      : NextResponse.next({ request: { headers: request.headers } });

  if (newAccess) {
    response.cookies.set(ACCESS_COOKIE, newAccess, tokenCookieOptions(newAccess));
  }
  return clearIfDead(response);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
