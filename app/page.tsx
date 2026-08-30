import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-6 rounded-xl border p-10">
        <h1 className="text-2xl font-bold">Next3 E-Commerce</h1>

        <p className="text-muted-foreground">Sign in to continue</p>

        <div className="flex gap-3">
          <Link
            href="/signin"
            className="rounded-md bg-black px-5 py-3 text-sm font-medium text-white"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="rounded-md border px-5 py-3 text-sm font-medium"
          >
            Sign up
          </Link>
        </div>
      </div>
    </main>
  );
}
