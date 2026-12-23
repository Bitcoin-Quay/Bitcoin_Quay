"use client";

import { useParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useLabSession } from "@/components/staff-shell";
import { StatusMark } from "@/components/status-mark";
import { ApiError, labJson } from "@/lib/api";
import type { LabRequest } from "@/lib/types";

export default function ApprovalDetailPage() {
  const session = useLabSession();
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [item, setItem] = useState<LabRequest | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const next = await labJson<LabRequest>(`/api/requests/${id}`);
    setItem(next);
  }, [id]);

  useEffect(() => {
    load().catch((err: unknown) =>
      setError(err instanceof Error ? err.message : "Request could not load."),
    );
  }, [load]);

  async function decide(decision: "approve" | "reject"): Promise<void> {
    setBusy(true);
    setError(null);
    try {
      const next = await labJson<LabRequest>(`/api/requests/${id}/decision`, {
        method: "POST",
        body: JSON.stringify({ decision }),
      });
      setItem(next);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        setError(`${err.message} Reloading the current record.`);
        try {
          await load();
        } catch {
          // Keep the conflict message.
        }
      } else {
        setError(err instanceof ApiError ? err.message : "The decision was not recorded.");
      }
    } finally {
      setBusy(false);
    }
  }

  if (!item && !error) {
    return <p>Loading request…</p>;
  }

  return (
    <>
      <p className="kicker">Request</p>
      <h1>Review {item?.reviewReference ?? id}</h1>
      {error ? (
        <div className="error" role="alert">
          {error}
        </div>
      ) : null}
      {item ? (
        <>
          <article className="card">
            <p>
              Connector: {item.connector} · Purpose: read-only core reporting
            </p>
            <p>Credit union review reference: {item.reviewReference}</p>
            <p>Requester: {item.requester}</p>
            <p>Requested: {item.requestedAt ?? "see evidence"}</p>
            {item.decidedBy ? (
              <p>
                Decision by {item.decidedBy} at {item.decidedAt}
              </p>
            ) : null}
            <p>
              <StatusMark cue={item.status} label={item.label} />
            </p>
            <p className="meta">{item.connection}. No execution in this lab.</p>
          </article>
          {session.capabilities.decide && item.status === "pending" ? (
            <div className="primary-action actions">
              <button
                className="primary"
                type="button"
                disabled={busy}
                onClick={() => void decide("approve")}
              >
                Approve
              </button>
              <button type="button" disabled={busy} onClick={() => void decide("reject")}>
                Deny
              </button>
            </div>
          ) : null}
          {!session.capabilities.decide ? (
            <p className="meta">This role cannot decide. Open Evidence to read the record.</p>
          ) : null}
        </>
      ) : null}
    </>
  );
}
