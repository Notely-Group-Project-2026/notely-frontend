import "server-only";

const BACKEND_URL = process.env.BACKEND_URL ?? "http://localhost:8000";

export type TokenPair = { access: string; refresh: string };
export type User = { id: number; username: string; email: string };

export type ApiError = {
  status?: number;
  fieldErrors: Record<string, string[]>;
  formError?: string;
};

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: ApiError };

const GENERIC_ERROR = "Something went wrong. Please try again.";

/** Maps a DRF error body ({field: [msg]} or {detail: msg}) to a form-friendly shape. */
function parseDrfErrors(body: unknown, status: number): ApiError {
  if (typeof body !== "object" || body === null) {
    return { status, fieldErrors: {}, formError: GENERIC_ERROR };
  }

  const { detail, non_field_errors, ...fields } = body as Record<string, unknown>;
  const fieldErrors: Record<string, string[]> = {};
  for (const [name, value] of Object.entries(fields)) {
    const messages = Array.isArray(value) ? value : [value];
    fieldErrors[name] = messages.filter((m): m is string => typeof m === "string");
  }

  const formError =
    typeof detail === "string"
      ? detail
      : Array.isArray(non_field_errors)
        ? String(non_field_errors[0])
        : Object.keys(fieldErrors).length === 0
          ? GENERIC_ERROR
          : undefined;

  return { status, fieldErrors, formError };
}

type RequestOptions = {
  method?: "GET" | "POST";
  body?: Record<string, string>;
  accessToken?: string;
};

export async function backendFetch<T>(
  path: string,
  { method = "GET", body, accessToken }: RequestOptions = {},
): Promise<ApiResult<T>> {
  const headers: Record<string, string> = {};
  if (body) headers["Content-Type"] = "application/json";
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

  let response: Response;
  try {
    response = await fetch(`${BACKEND_URL}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    return { ok: false, error: { fieldErrors: {}, formError: "Cannot reach the server." } };
  }

  const json: unknown = await response.json().catch(() => null);
  if (!response.ok) return { ok: false, error: parseDrfErrors(json, response.status) };
  return { ok: true, data: json as T };
}
