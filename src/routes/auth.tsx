import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate, useRouter } from "@tanstack/react-router";
import { Lock, UserRound } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { claimFirstAdmin, getAdminSetupAvailable } from "@/lib/content.functions";
import { useT } from "@/lib/i18n";

export const usernameToEmail = (username: string) => {
  const normalized = username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
  return `${normalized}@dus.local`;
};

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search["redirect"] === "string" && search["redirect"].startsWith("/") ? search["redirect"] : "/admin",
  }),
  loader: () => getAdminSetupAvailable(),
  head: () => ({
    meta: [
      { title: "Administrator Sign In | DUS Dhaka" },
      { name: "description", content: "Secure sign-in for authorised DUS website administrators." },
      { property: "og:title", content: "DUS Administrator Sign In" },
      { property: "og:description", content: "Authorised administrators only." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const tr = useT();
  const setup = Route.useLoaderData();
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const username = String(form.get("username") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (!username || password.length < 6) {
      setError("Enter your username and a password of at least 6 characters.");
      return;
    }
    setBusy(true);
    setError("");
    const email = usernameToEmail(username);
    const result = setup
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) {
      setBusy(false);
      setError(setup ? "The administrator account could not be created. Try signing in again." : "The username or password is incorrect.");
      return;
    }
    if (!result.data.session) {
      setBusy(false);
      setError("Confirm the account, then sign in.");
      return;
    }
    if (setup) {
      try {
        await claimFirstAdmin();
      } catch {
        await supabase.auth.signOut();
        setBusy(false);
        setError("This account is not authorised to become administrator.");
        return;
      }
    }
    await router.invalidate();
    await navigate({ to: redirect, replace: true });
  };

  return (
    <main className="admin-auth">
      <section className="admin-auth-card" aria-labelledby="admin-login-title">
        <a href="/" className="admin-auth-brand"><img src="/media/dus_logo_clear.png" alt="DUS" /></a>
        <span className="admin-eyebrow">{tr("Secure administration")}</span>
        <h1 id="admin-login-title">{tr(setup ? "Create the first administrator" : "Administrator sign in")}</h1>
        <p>{tr(setup ? "Create the requested administrator account to start editing the website." : "Use your administrator username and password.")}</p>
        <form onSubmit={submit} className="admin-form">
          <label>{tr("Username")}
            <span className="admin-input-icon"><UserRound size={18} /><input name="username" autoComplete="username" required maxLength={60} defaultValue={setup ? "admin" : ""} /></span>
          </label>
          <label>{tr("Password")}
            <span className="admin-input-icon"><Lock size={18} /><input name="password" type="password" autoComplete={setup ? "new-password" : "current-password"} required minLength={6} /></span>
          </label>
          {error && <p className="admin-error" role="alert">{tr(error)}</p>}
          <button className="admin-button admin-button-primary" disabled={busy} type="submit">
            {tr(busy ? "Please wait…" : setup ? "Create administrator" : "Sign in")}
          </button>
        </form>
        <a className="admin-back-link" href="/">{tr("Back to website")}</a>
      </section>
    </main>
  );
}
