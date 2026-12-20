import SoftAurora from "@/components/backgrounds/SoftAurora";
import { Navbar } from "@/components/notely/Navbar";
import { Dropzone, DropzoneEmptyState } from "@/components/kibo-ui/dropzone";

export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-60"
      >
        <SoftAurora />
      </div>
      <Navbar />
      <main className="relative z-10 mx-auto max-w-5xl px-6">
        <section className="flex min-h-svh items-center">
          <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-16 text-center">
            <div className="flex flex-col items-center gap-6">
              <h1 className="text-6xl font-semibold tracking-tight sm:text-7xl md:text-8xl">
                Notely AI
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground sm:text-xl">
                Turn sound into sheet music. Upload a recording and let AI
                transcribe it into clean, editable notes in seconds.
              </p>
            </div>
            <Dropzone className="h-60 w-full max-w-xl">
              <DropzoneEmptyState />
            </Dropzone>
          </div>
        </section>
      </main>
    </div>
  );
}
