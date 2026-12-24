import type { Metadata } from "next";

import { RegisterForm } from "@/components/notely/auth/RegisterForm";
import { Navbar } from "@/components/notely/Navbar";

export const metadata: Metadata = { title: "Register – Notely" };

export default function Register() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-background">
      <Navbar />
      <main className="relative z-10 flex min-h-svh items-center justify-center px-6 py-24">
        <RegisterForm />
      </main>
    </div>
  );
}
