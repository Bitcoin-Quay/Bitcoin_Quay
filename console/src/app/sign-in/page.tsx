"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ApiError, labJson, setCsrf } from "@/lib/api";
import { roleLabel, type LabRole, type Session } from "@/lib/types";

const ROLES: LabRole[] = ["maker", "checker", "viewer"];

export default function SignInPage() {
  const router = useRouter();
  const [role, setRole] = useState<LabRole>("maker");
  const [secret, setSecret] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const session = await labJson<Session>("/api/session", {
        method: "POST",
        body: JSON.stringify({ role, secret }),
      });
      setCsrf(session.csrf);
      router.replace("/");
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Sign-in failed. Use a lab role secret from the bootstrap file.",
      );
      setBusy(false);
    }
  }

  return (
    <main id="main" className="shell">
      <div style={{ maxWidth: "28rem", margin: "2rem auto", padding: "0 1rem" }}>
        <p className="kicker">Credit union lab</p>
        <h1>Sign in</h1>
        <p className="lede">
          Distinct Maker, Checker, and Viewer secrets. The browser does not choose
          identity, time, or policy.
        </p>
        <form onSubmit={(event) => void onSubmit(event)}>
          <p>
            <label htmlFor="lab-role">Lab role</label>
            <select
              id="lab-role"
              name="role"
              value={role}
              onChange={(event) => setRole(event.target.value as LabRole)}
              autoComplete="username"
            >
              {ROLES.map((item) => (
                <option key={item} value={item}>
                  {roleLabel(item)}
                </option>
              ))}
            </select>
          </p>
          <p>
            <label htmlFor="lab-secret">Lab secret</label>
            <input
              id="lab-secret"
              name="secret"
              type="password"
              autoComplete="current-password"
              required
              value={secret}
              onChange={(event) => setSecret(event.target.value)}
            />
          </p>
          {error ? (
            <div className="error" role="alert">
              {error}
            </div>
          ) : null}
          <div className="primary-action">
            <button className="primary" type="submit" disabled={busy}>
              Sign in
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
