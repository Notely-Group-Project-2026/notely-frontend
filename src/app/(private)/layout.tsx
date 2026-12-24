import type { Metadata } from "next";

import { RootDocument } from "@/components/notely/RootDocument";

export const metadata: Metadata = {
  title: "Dashboard – Notely",
};

export default function PrivateLayout({ children }: LayoutProps<"/">) {
  return <RootDocument>{children}</RootDocument>;
}
