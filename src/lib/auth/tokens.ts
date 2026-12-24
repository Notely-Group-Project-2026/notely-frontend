export const ACCESS_COOKIE = "access_token";
export const REFRESH_COOKIE = "refresh_token";

// Treat tokens expiring within this window as already expired.
const EXPIRY_SKEW_SECONDS = 10;

/** Reads the `exp` claim (seconds since epoch). Does NOT verify the signature; the backend does. */
export function decodeJwtExp(token: string): number | null {
  const payload = token.split(".")[1];
  if (!payload) return null;
  try {
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const claims: unknown = JSON.parse(atob(base64));
    if (typeof claims === "object" && claims !== null && "exp" in claims) {
      const { exp } = claims as { exp: unknown };
      return typeof exp === "number" ? exp : null;
    }
  } catch {
    // Malformed token: treated as not fresh.
  }
  return null;
}

export function isTokenFresh(token: string | undefined): token is string {
  if (!token) return false;
  const exp = decodeJwtExp(token);
  return exp !== null && exp - EXPIRY_SKEW_SECONDS > Date.now() / 1000;
}

/** Cookie lifetime follows the token's own expiry, so it never drifts from backend settings. */
export function tokenCookieOptions(token: string) {
  const exp = decodeJwtExp(token);
  const maxAge = exp === null ? undefined : Math.max(0, Math.floor(exp - Date.now() / 1000));
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  } as const;
}
