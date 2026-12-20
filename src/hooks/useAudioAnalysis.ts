"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { analyzeAudio, AnalysisError } from "@/services/analysisService";
import type { AnalysisResponse } from "@/types/analysis";

export type AudioAnalysisState =
  | { status: "idle" }
  | { status: "loading"; file: File }
  | { status: "success"; file: File; result: AnalysisResponse }
  | { status: "error"; file?: File; error: string };

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

export function useAudioAnalysis() {
  const [state, setState] = useState<AudioAnalysisState>({ status: "idle" });
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const analyze = useCallback(async (file: File) => {
    // Only one file is processed at a time; a new upload supersedes the previous one.
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState({ status: "loading", file });
    try {
      const result = await analyzeAudio(file, controller.signal);
      setState({ status: "success", file, result });
    } catch (error) {
      if (isAbortError(error)) return;
      setState({
        status: "error",
        file,
        error:
          error instanceof AnalysisError
            ? error.message
            : "Something went wrong. Try again.",
      });
    }
  }, []);

  // Used for client-side rejections (wrong type, too large, too many files).
  const reject = useCallback((message: string) => {
    controllerRef.current?.abort();
    setState({ status: "error", error: message });
  }, []);

  const reset = useCallback(() => {
    controllerRef.current?.abort();
    setState({ status: "idle" });
  }, []);

  return { state, analyze, reject, reset };
}
