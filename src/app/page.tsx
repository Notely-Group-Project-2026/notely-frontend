import SoftAurora from "@/components/backgrounds/SoftAurora";
import { Navbar } from "@/components/notely/Navbar";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-20"
      >
        <SoftAurora />
      </div>
      <Navbar />
      <main className="relative z-10 mx-auto max-w-5xl px-6 py-12"></main>
    </div>
  );
}
