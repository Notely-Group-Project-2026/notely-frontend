import type { Metadata } from "next";

import { LoginForm } from "@/components/notely/auth/LoginForm";
import { Navbar } from "@/components/notely/Navbar";

export const metadata: Metadata = { title: "Log in – Notely" };

export default function Login() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background">
      <Navbar />
      <main className="relative z-10 flex min-h-svh items-center justify-center px-6 py-24">
        <LoginForm />
      </main>
    </div>
  );
}
