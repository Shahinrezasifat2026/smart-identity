"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-zinc-50 px-6">
      <div className="max-w-md w-full border border-zinc-200 bg-white p-8 text-center">
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-400">
          Application Error
        </p>
        <h1 className="mt-2 text-xl font-semibold text-zinc-950">
          Something went wrong
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          {error.message || "An unexpected error occurred."}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
