import { Suspense } from "react";

import { LogoutButton } from "@/components/notely/auth/LogoutButton";
import { getCurrentUser } from "@/lib/auth/dal";

export default function Dashboard() {
  return (
    <main className="relative z-10 mx-auto flex min-h-svh w-full max-w-3xl flex-col gap-6 px-6 py-24">
      {/* Reads the session cookie, so it streams in behind a Suspense boundary. */}
      <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
        <Welcome />
      </Suspense>
    </main>
  );
}

async function Welcome() {
  const user = await getCurrentUser();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">Welcome, {user.username}</h1>
      <p className="text-sm text-muted-foreground">Signed in as {user.email}</p>
      <div>
        <LogoutButton />
      </div>
    </>
  );
}
