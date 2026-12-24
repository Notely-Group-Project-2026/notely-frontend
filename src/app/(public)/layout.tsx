import type { Metadata } from "next";

import { RootDocument } from "@/components/notely/RootDocument";

export const metadata: Metadata = {
  title: "Notely",
  description: "Notely AI - sound to notes transcription",
};

export default function PublicLayout({ children }: LayoutProps<"/">) {
  return <RootDocument>{children}</RootDocument>;
}
