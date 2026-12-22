"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="mt-8 space-y-3">
      <input
        type="password"
        name="password"
        placeholder="Password"
        autoComplete="current-password"
        autoFocus
        required
        className="w-full border border-line bg-panel px-3 py-3 text-sm outline-none focus:border-ink"
      />
      <button
        disabled={pending}
        className="w-full bg-ink py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-paper transition-colors hover:bg-signal disabled:opacity-50"
      >
        {pending ? "Checking…" : "Sign in"}
      </button>
      {state?.error && <p className="text-sm text-signal">{state.error}</p>}
    </form>
  );
}
