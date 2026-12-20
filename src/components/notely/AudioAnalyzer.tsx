"use client";

import { AlertCircleIcon } from "lucide-react";

import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/kibo-ui/dropzone";
import { PredictionResult } from "@/components/notely/PredictionResult";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { ACCEPTED_AUDIO_TYPES, MAX_UPLOAD_SIZE_BYTES } from "@/constants/api";
import { useAudioAnalysis } from "@/hooks/useAudioAnalysis";

export function AudioAnalyzer() {
  const { state, analyze, reject } = useAudioAnalysis();

  const file = state.status === "idle" ? undefined : state.file;

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6">
      <Dropzone
        className="h-60 w-full"
        accept={ACCEPTED_AUDIO_TYPES}
        maxFiles={1}
        multiple={false}
        maxSize={MAX_UPLOAD_SIZE_BYTES}
        src={file ? [file] : undefined}
        disabled={state.status === "loading"}
        onDrop={([accepted]) => {
          if (accepted) void analyze(accepted);
        }}
        onError={(error) => reject(error.message)}
      >
        <DropzoneEmptyState />
        <DropzoneContent />
      </Dropzone>

      {state.status === "loading" && (
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Spinner /> Analyzing…
        </p>
      )}

      {state.status === "error" && (
        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}

      {state.status === "success" && (
        <PredictionResult predictions={state.result.predictions} />
      )}
    </div>
  );
}
