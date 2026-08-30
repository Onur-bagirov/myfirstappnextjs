import Link from "next/link";
import { SignupForm } from "@/components/auth/signup-form";

export default function SignupPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40"/>
      <div className="relative flex w-full max-w-sm flex-col gap-8 rounded-xl border border-border bg-background p-10">
        <div className="flex flex-col items-center gap-2 text-center">
          <Link href="/" className="text-sm font-bold tracking-widest uppercase">
            Next3
          </Link>
          <h1 className="text-2xl font-bold">Create your account</h1>
          <p className="text-sm text-muted-foreground">
            Sign up to start shopping
          </p>
        </div>
        <SignupForm />
        <p className="text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link href="/signin" className="font-medium text-foreground underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}