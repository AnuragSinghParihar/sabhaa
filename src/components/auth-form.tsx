"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authHeader, supabase } from "@/lib/supabase";

const FIELD = "mt-1.5 h-12 w-full rounded-xl border border-line bg-white/60 px-4 text-sm text-ink outline-none placeholder:text-soft/55 focus:border-ink focus:ring-2 focus:ring-marigold/40";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice] = useState("");
  const signup = mode === "signup";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (signup && password.length < 8) return setError("Use at least 8 characters for your password.");
    const sb = supabase();
    if (!sb) {
      // No backend connected yet: let the founder click through the product flow.
      sessionStorage.setItem("sabhaa.preview", JSON.stringify({ name, email }));
      return router.push(signup ? "/onboarding" : "/app");
    }
    setBusy(true);
    if (signup) {
      const res = await fetch("/api/signup", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name, email, password }) });
      if (!res.ok) {
        setBusy(false);
        return setError(((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? "Could not create the account.");
      }
    }
    const { error } = await sb.auth.signInWithPassword({ email: email.trim().toLowerCase(), password });
    setBusy(false);
    if (error) return setError(/invalid login/i.test(error.message) ? "That email and password don't match. Try again." : error.message);
    if (signup) return router.push("/onboarding");
    // Returning users go to their council room, or to set-up if they never finished it.
    const mine = await fetch("/api/company", { headers: await authHeader() }).then((r) => r.json()).catch(() => null);
    router.push(mine?.company ? "/app" : "/onboarding");
  };

  return (
    <div>
      <h1 className="text-4xl">{signup ? "Set up your council" : "Welcome back"}</h1>
      <p className="mt-2 text-sm text-soft">{signup ? "Create your account. Next, we'll learn about your company." : "Log in to see what your council has prepared."}</p>

      {notice ? (
        <p className="mt-6 rounded-2xl border border-leaf bg-leaf/10 p-4 text-sm text-leaf">{notice}</p>
      ) : (
        <form onSubmit={submit} className="mt-7 space-y-4">
          {signup && (
            <label className="block text-xs font-semibold text-soft">Your name
              <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your full name" className={FIELD} />
            </label>
          )}
          <label className="block text-xs font-semibold text-soft">Work email
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@company.com" className={FIELD} />
          </label>
          <label className="block text-xs font-semibold text-soft">Password
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={signup ? "new-password" : "current-password"} placeholder={signup ? "At least 8 characters" : "Your password"} className={FIELD} />
          </label>
          {error && <p role="alert" className="text-sm font-medium text-vermilion">{error}</p>}
          <button disabled={busy} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-marigold font-bold text-ink transition-transform hover:scale-[1.01] disabled:opacity-60">
            {busy ? <Loader2 className="size-4 animate-spin" /> : null}
            {signup ? "Create account" : "Log in"} <ArrowRight className="size-4" />
          </button>
        </form>
      )}

      <p className="mt-6 text-sm text-soft">
        {signup ? "Already have an account? " : "New to Sabhaa? "}
        <Link href={signup ? "/login" : "/signup"} className="font-semibold text-ink underline decoration-marigold decoration-2 underline-offset-4">{signup ? "Log in" : "Create an account"}</Link>
      </p>
      {!supabase() && <p className="mt-6 rounded-xl border border-line bg-white/50 p-3 text-xs text-soft">Preview mode: accounts are not saved yet. Sign-up becomes real once Sabhaa&apos;s database is connected.</p>}
    </div>
  );
}
