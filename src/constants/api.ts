// Inlined at build time; the default matches the backend published by docker compose.
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const ANALYSIS_ENDPOINT = `${API_BASE_URL}/api/v1/analysis`;

// Keep in sync with MAX_UPLOAD_SIZE_MB on the backend (the server remains the source of truth).
export const MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024;

export const ACCEPTED_AUDIO_TYPES = {
  "audio/wav": [".wav"],
  "audio/x-wav": [".wav"],
  "audio/mpeg": [".mp3"],
};
