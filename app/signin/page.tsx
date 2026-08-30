import Link from "next/link";
import { SigninForm } from "@/components/auth/signin-form";

export default function SigninPage() {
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
          <h1 className="text-2xl font-bold">Sign in to your account</h1>
          <p className="text-sm text-muted-foreground">
            Enter your email and password to continue
          </p>
        </div>
        <SigninForm />
        <p className="text-center text-xs text-muted-foreground">
          Don not have an account?{" "}
          <Link href="/signup" className="font-medium text-foreground underline underline-offset-4">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}