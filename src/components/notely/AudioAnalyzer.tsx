"use client";

import { useState } from "react";

import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/kibo-ui/dropzone";

const ACCEPTED_AUDIO_TYPES = {
  "audio/wav": [".wav"],
  "audio/x-wav": [".wav"],
  "audio/mpeg": [".mp3"],
};

// UI-only for now: the dropped file is displayed but never sent anywhere.
export function AudioAnalyzer() {
  const [file, setFile] = useState<File>();

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6">
      <Dropzone
        className="h-60 w-full"
        accept={ACCEPTED_AUDIO_TYPES}
        maxFiles={1}
        multiple={false}
        src={file ? [file] : undefined}
        onDrop={([accepted]) => setFile(accepted)}
      >
        <DropzoneEmptyState />
        <DropzoneContent />
      </Dropzone>
    </div>
  );
}
