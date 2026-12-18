"use client";

import Localized from "@/components/i18n/Localized";
import { useEffect, useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getWingsSupabaseConfig } from "@/lib/supabase-wings";
let client: SupabaseClient | undefined;
let callback: Promise<void> | undefined;
function deletionAuth() {
  if (!client) {
    const { supabaseUrl, supabaseAnonKey } = getWingsSupabaseConfig();
    client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        flowType: "pkce",
        storageKey: "wings-deletion-verification",
        storage: window.localStorage,
        persistSession: true,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  }
  return client;
}
async function finishVerification() {
  const url = new URL(window.location.href);
  const code = url.searchParams.get("code");
  const error = url.searchParams.has("error") || url.hash.includes("error=");
  if (code || error) window.history.replaceState(null, "", "/delete-account");
  if (error)
    throw new Error(
      "This verification link is invalid or expired. Request a new link.",
    );
  if (code) {
    const { error } = await deletionAuth().auth.exchangeCodeForSession(code);
    if (error)
      throw new Error(
        "Open the link in the same browser used to request it, or request a new link.",
      );
  }
}
export default function AccountDeletionForm() {
  const [email, setEmail] = useState("");
  const [verifiedEmail, setVerifiedEmail] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [busy, setBusy] = useState(true);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  useEffect(() => {
    let active = true;
    callback ??= finishVerification();
    void callback
      .then(async () => {
        const { data } = await deletionAuth().auth.getUser();
        if (active) setVerifiedEmail(data.user?.email ?? null);
      })
      .catch((e: Error) => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, []);
  async function sendLink(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const { error } = await deletionAuth().auth.signInWithOtp({
        email: email.trim(),
        options: {
          shouldCreateUser: false,
          emailRedirectTo: `${window.location.origin}/delete-account`,
        },
      });
      // Do not reveal whether an address has an account.
      if (
        error &&
        !["user_not_found", "signup_disabled"].includes(error.code ?? "")
      ) {
        throw new Error(
          "Unable to send a verification link right now. Wait a minute and try again.",
        );
      }
      setNotice(
        "If this email belongs to a Wings account, a verification link has been sent. Open it in this browser. No account is deleted by opening the link.",
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to send the link.");
    } finally {
      setBusy(false);
    }
  }
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!confirmed) return;
    setBusy(true);
    setError("");
    try {
      const { data } = await deletionAuth().auth.getSession();
      if (!data.session) throw new Error("Verify your email again.");
      const response = await fetch("/api/account-deletion-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${data.session.access_token}`,
        },
        body: JSON.stringify({
          confirmed: true,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Request failed.");
      setComplete(true);
      setNotice(
        `Your verified request has been sent to Wings support. Reference: ${result.reference}. Your account has not yet been deleted. Support will contact you at ${verifiedEmail} about completion or any information that must be retained.`,
      );
      await deletionAuth().auth.signOut({
        scope: "local",
      });
      setVerifiedEmail(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed.");
    } finally {
      setBusy(false);
    }
  }
  async function reset() {
    await deletionAuth().auth.signOut({
      scope: "local",
    });
    setVerifiedEmail(null);
    setConfirmed(false);
    setNotice("");
    setError("");
  }
  const button =
    "rounded-xl bg-blue-500 px-5 py-3 font-semibold text-white hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-50";
  return (
    <Localized>
      <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-white">
          Request account deletion
        </h2>
        {error && (
          <p role="alert" className="mt-4 text-sm text-red-300">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="mt-4 text-sm leading-6 text-cyan-200">
            {notice}
          </p>
        )}
        {!complete &&
          (verifiedEmail ? (
            <form onSubmit={submit} className="mt-5 space-y-5">
              <p className="break-all text-slate-300">
                Email verified: <strong>{verifiedEmail}</strong>
              </p>
              <label className="flex gap-3 text-sm leading-6 text-slate-300">
                <input
                  className="mt-1 size-4 shrink-0"
                  type="checkbox"
                  required
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                />
                I request permanent deletion of my Wings account and associated
                data as described on this page. I understand that support
                processes this request manually and that deleting Wings does not
                cancel an Apple or other external subscription.
              </label>
              <button className={button} disabled={busy || !confirmed}>
                {busy ? "Sending…" : "Confirm deletion request"}
              </button>
              <button
                type="button"
                onClick={() => {
                  void reset();
                }}
                disabled={busy}
                className="block text-sm text-slate-400 underline"
              >
                Use another email or request a fresh link
              </button>
            </form>
          ) : (
            <form onSubmit={sendLink} className="mt-5 space-y-4">
              <p className="text-sm leading-6 text-slate-400">
                Verify the email associated with your Wings account. You do not
                need the installed app or your password. After verification,
                return here and confirm your request within 15 minutes.
              </p>
              <label
                htmlFor="deletion-email"
                className="block text-sm text-slate-200"
              >
                Wings account email
              </label>
              <input
                id="deletion-email"
                autoComplete="email"
                type="email"
                required
                maxLength={254}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-slate-950 px-4 py-3 text-white focus:outline-2 focus:outline-blue-400"
              />
              <button className={button} disabled={busy}>
                {busy ? "Please wait…" : "Send verification link"}
              </button>
            </form>
          ))}
      </div>
    </Localized>
  );
}
