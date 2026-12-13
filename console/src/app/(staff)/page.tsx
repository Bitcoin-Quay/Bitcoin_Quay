"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StatusMark } from "@/components/status-mark";
import { ApiError, labJson } from "@/lib/api";
import { nodeCue, type EvidencePayload, type Setup } from "@/lib/types";

export default function OverviewPage() {
  const [setup, setSetup] = useState<Setup | null>(null);
  const [evidence, setEvidence] = useState<EvidencePayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      labJson<Setup>("/api/setup"),
      labJson<EvidencePayload>("/api/evidence"),
    ])
      .then(([nextSetup, nextEvidence]) => {
        setSetup(nextSetup);
        setEvidence(nextEvidence);
      })
      .catch((err: unknown) => {
        if (err instanceof ApiError && err.status === 503) {
          setError(err.message);
          return;
        }
        setError(err instanceof Error ? err.message : "Overview could not load.");
      });
  }, []);

  if (error) {
    return (
      <>
        <h1>Command Center</h1>
        <div className="error" role="alert">
          {error}
        </div>
        <p>The snapshot failed closed. Do not treat this as a green evidence state.</p>
      </>
    );
  }

  if (!setup || !evidence) {
    return <p>Loading overview…</p>;
  }

  const latest = [...evidence.events].reverse()[0];
  const resumeHref = evidence.pendingCount > 0 ? "/approvals" : "/add-ons";

  return (
    <>
      <p className="kicker">Command Center</p>
      <h1>Overview</h1>
      <p className="lede">
        One change. One record. This lab is governance only: no funds, no member
        payloads, no live core connection.
      </p>
      <div className="cards">
        <article className="card">
          <h2>Profile</h2>
          <p>
            {setup.profile} · {setup.mode}
          </p>
        </article>
        <article className="card">
          <h2>Node</h2>
          <p>
            <StatusMark cue={nodeCue(setup.node.state)} label={setup.node.label} />
          </p>
          <p className="meta">
            Network: {setup.node.network ?? "unknown"} · Version:{" "}
            {setup.node.version ?? "unknown"}
          </p>
        </article>
        <article className="card">
          <h2>Evidence</h2>
          {setup.evidence.state === "empty" ? (
            <StatusMark cue="Empty" label="No recorded events" />
          ) : (
            <StatusMark cue="Verified" label="Ledger verifies" />
          )}
          <p className="meta">
            Checked {setup.evidence.checkedAt} · {setup.evidence.events} events ·{" "}
            {setup.evidence.intents} intents
          </p>
        </article>
        <article className="card">
          <h2>Review queue</h2>
          <p>
            <StatusMark
              cue={evidence.pendingCount > 0 ? "Pending" : "Clear"}
              label={`${evidence.pendingCount} pending`}
            />
          </p>
          {latest ? (
            <p>
              Latest record: {latest.kind} by {latest.actorId} at {latest.at}.{" "}
              <Link href="/evidence">Open evidence</Link>
            </p>
          ) : (
            <p>No recorded events yet.</p>
          )}
        </article>
      </div>
      <div className="primary-action actions">
        <Link className="button primary" href={resumeHref}>
          Resume task
        </Link>
        <Link className="button" href="/setup">
          Open setup checklist
        </Link>
      </div>
    </>
  );
}
