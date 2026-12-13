"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ApiError, labJson, loadSession, setCsrf } from "@/lib/api";
import { roleLabel, type Session } from "@/lib/types";

const SessionContext = createContext<Session | null>(null);

export function useLabSession(): Session {
  const session = useContext(SessionContext);
  if (!session) {
    throw new Error("Lab session is not ready.");
  }
  return session;
}

const NAV = [
  { href: "/", label: "Overview" },
  { href: "/setup", label: "Setup" },
  { href: "/add-ons", label: "Add-ons" },
  { href: "/approvals", label: "Approvals" },
  { href: "/evidence", label: "Evidence" },
] as const;

export function StaffShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadSession()
      .then(setSession)
      .catch((err: unknown) => {
        if (err instanceof ApiError && err.status === 401) {
          router.replace("/sign-in");
          return;
        }
        setError(err instanceof Error ? err.message : "The lab service is unavailable.");
      });
  }, [router]);

  const current = useMemo(
    () => NAV.find((item) => item.href === pathname)?.href ?? "",
    [pathname],
  );

  async function signOut(): Promise<void> {
    try {
      await labJson("/api/session", { method: "DELETE" });
    } catch {
      // Cookie is cleared server-side when the session exists.
    }
    setCsrf("");
    router.replace("/sign-in");
  }

  if (error) {
    return (
      <main id="main">
        <div className="error" role="alert">
          {error}
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main id="main">
        <p>Loading lab session…</p>
      </main>
    );
  }

  return (
    <SessionContext.Provider value={session}>
      <div className="shell">
        <header className="bar">
          <div className="bar-inner">
            <Link className="wordmark" href="/">
              Bitcoin <span>Quay</span> lab
            </Link>
            <nav aria-label="Staff">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="session-meta">
              {roleLabel(session.role)}
              <button type="button" onClick={() => void signOut()} style={{ marginLeft: "0.8rem" }}>
                Sign out
              </button>
            </div>
          </div>
        </header>
        <main id="main">{children}</main>
      </div>
    </SessionContext.Provider>
  );
}
