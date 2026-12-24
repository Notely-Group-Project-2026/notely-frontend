import "server-only";

import { cookies } from "next/headers";

import type { TokenPair } from "./api";
import { ACCESS_COOKIE, REFRESH_COOKIE, tokenCookieOptions } from "./tokens";

export async function setSessionCookies({ access, refresh }: TokenPair) {
  const store = await cookies();
  store.set(ACCESS_COOKIE, access, tokenCookieOptions(access));
  store.set(REFRESH_COOKIE, refresh, tokenCookieOptions(refresh));
}

export async function clearSessionCookies() {
  const store = await cookies();
  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
}

export async function getAccessToken(): Promise<string | undefined> {
  return (await cookies()).get(ACCESS_COOKIE)?.value;
}
