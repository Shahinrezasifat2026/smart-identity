import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-50 px-6">
      <div className="max-w-md w-full border border-zinc-200 bg-white p-8 text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-400">
          404
        </p>
        <h1 className="mt-2 text-2xl font-serif text-zinc-950">
          Profile Not Found
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          The requested digital identity profile does not exist or is currently
          unpublished.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center justify-center bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}
