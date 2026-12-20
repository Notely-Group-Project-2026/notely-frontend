import { ANALYSIS_ENDPOINT } from "@/constants/api";
import type { AnalysisResponse } from "@/types/analysis";

export class AnalysisError extends Error {
  constructor(
    message: string,
    readonly status?: number
  ) {
    super(message);
    this.name = "AnalysisError";
  }
}

async function readErrorDetail(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (
      typeof body === "object" &&
      body !== null &&
      "detail" in body &&
      typeof body.detail === "string"
    ) {
      return body.detail;
    }
  } catch {
    // Body is not JSON; fall through to the generic message.
  }
  return `Analysis failed (HTTP ${response.status}).`;
}

export async function analyzeAudio(
  file: File,
  signal?: AbortSignal
): Promise<AnalysisResponse> {
  const body = new FormData();
  body.append("file", file);

  let response: Response;
  try {
    response = await fetch(ANALYSIS_ENDPOINT, { method: "POST", body, signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
    throw new AnalysisError("Cannot reach the server. Try again later.");
  }

  if (!response.ok) {
    throw new AnalysisError(await readErrorDetail(response), response.status);
  }

  return (await response.json()) as AnalysisResponse;
}
