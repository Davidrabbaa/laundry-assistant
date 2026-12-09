"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [registering, setRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.SyntheticEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    const credentials = { email, password };
    const { data, error } = registering
      ? await supabase.auth.signUp(credentials)
      : await supabase.auth.signInWithPassword(credentials);

    if (error) setMessage(error.message);
    else if (!data.session) setMessage("Check your email to confirm your account.");
    setBusy(false);
  }

  const title = registering ? "Create account" : "Log in";
  const inputStyle = "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2";

  return (
    <div className="mx-auto mt-16 max-w-sm">
      <h1 className="text-2xl font-bold">{title}</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium">
          Email
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputStyle}
          />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input
            type="password"
            required
            minLength={registering ? 8 : undefined}
            autoComplete={registering ? "new-password" : "current-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputStyle}
          />
        </label>
        <button
          disabled={busy}
          className="w-full rounded-md bg-sky-700 py-2 font-semibold text-white disabled:opacity-50"
        >
          {busy ? "Please wait..." : title}
        </button>
      </form>
      {message && <p role="status" className="mt-4 text-sm">{message}</p>}
      <button
        type="button"
        onClick={() => {
          setRegistering(!registering);
          setMessage("");
        }}
        className="mt-4 text-sm text-sky-700 underline"
      >
        {registering ? "Already have an account? Log in" : "New here? Create an account"}
      </button>
    </div>
  );
}