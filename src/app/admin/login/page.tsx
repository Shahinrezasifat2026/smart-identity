"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import { loginAction, type AuthActionState } from "@/actions/auth";

const initialState: AuthActionState = {};

export default function AdminLoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <main className="min-h-screen flex flex-col justify-between bg-zinc-50 px-6 py-10">
      <div className="mx-auto w-full max-w-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to public profile
        </Link>
      </div>

      <div className="mx-auto w-full max-w-sm border border-zinc-200 bg-white p-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center bg-zinc-950 text-white">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">
              SMART IDENTITY
            </p>
            <h1 className="text-lg font-semibold text-zinc-950 leading-tight">
              Administrator Sign In
            </h1>
          </div>
        </div>

        <form action={formAction} className="mt-7 space-y-4">
          {state.error && (
            <div
              role="alert"
              className="border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700"
            >
              {state.error}
            </div>
          )}

          <div>
            <label
              htmlFor="username"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              required
              className="w-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none focus:border-zinc-950 transition-colors"
              placeholder="admin"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs font-medium text-zinc-700 mb-1.5"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-950 outline-none focus:border-zinc-950 transition-colors"
              placeholder="••••••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 transition-colors"
          >
            {isPending ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>

      <p className="text-center text-xs text-zinc-400 font-mono">
        Protected Administrative Environment
      </p>
    </main>
  );
}
