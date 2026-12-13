"use client";

import { useEffect, useState } from "react";
import { useLabSession } from "@/components/staff-shell";
import { StatusMark } from "@/components/status-mark";
import { ApiError, labFetch, labJson } from "@/lib/api";
import type { EvidencePayload, LabRequest } from "@/lib/types";

export default function EvidencePage() {
  const session = useLabSession();
  const [payload, setPayload] = useState<EvidencePayload | null>(null);
  const [requests, setRequests] = useState<LabRequest[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      labJson<EvidencePayload>("/api/evidence"),
      labJson<{ requests: LabRequest[] }>("/api/requests"),
    ])
      .then(([nextEvidence, nextRequests]) => {
        setPayload(nextEvidence);
        setRequests(nextRequests.requests);
      })
      .catch((err: unknown) => {
        if (err instanceof ApiError && err.status === 503) {
          setError(err.message);
          return;
        }
        setError(err instanceof Error ? err.message : "Evidence could not load.");
      });
  }, []);

  async function download(id: string, reference: string | null): Promise<void> {
    setBusyId(id);
    setError(null);
    try {
      const response = await labFetch(`/api/evidence/${id}/bundle`, {
        method: "GET",
        csrf: true,
        csrfToken: session.csrf,
      });
      if (!response.ok) {
        const body = (await response.json()) as { message?: string };
        throw new Error(body.message ?? "Export is unavailable.");
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `quay-lab-evidence-${reference ?? id}.zip`;
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Export is unavailable.");
    } finally {
      setBusyId(null);
    }
  }

  if (error && !payload) {
    return (
      <>
        <h1>Evidence</h1>
        <div className="error" role="alert">
          {error}
        </div>
        <p>
          <StatusMark cue="Failed" label="Verification failed" />
        </p>
        <p>No green badge. Export is not served from an unverified snapshot.</p>
      </>
    );
  }

  if (!payload) {
    return <p>Loading evidence…</p>;
  }

  const exportable = requests.filter((item) => item.status !== "pending");

  return (
    <>
      <p className="kicker">Record</p>
      <h1>Evidence</h1>
      <p className="lede">
        Who, what, and when from the verified ledger. The receipt is not a signed
        vendor attestation.
      </p>
      {error ? (
        <div className="error" role="alert">
          {error}
        </div>
      ) : null}
      <p>
        {payload.verified ? (
          <StatusMark cue="Verified" label="Ledger verifies" />
        ) : (
          <StatusMark cue="Failed" label="Verification failed" />
        )}
      </p>
      <p className="meta">
        Profile {payload.profile} · {payload.events.length} events · head{" "}
        {payload.headHash}
      </p>
      {payload.events.length === 0 ? (
        <p>
          <StatusMark cue="Empty" label="No recorded events" />
        </p>
      ) : (
        <ol className="timeline">
          {payload.events.map((event) => (
            <li key={event.seq}>
              <strong>
                {event.kind} · {event.reviewReference ?? event.intentId}
              </strong>
              <p className="meta">
                {event.actorId} ({event.role}) at {event.at} UTC
              </p>
              <p>{event.detail}</p>
            </li>
          ))}
        </ol>
      )}
      {payload.canExport ? (
        <section className="warn">
          <h2>Download evidence bundle</h2>
          <p>
            This archive is the whole lab workspace, including every synthetic
            event in this lab. It is not proof that an external vendor reviewed
            the request, and it is not a signed receipt.
          </p>
          {exportable.length === 0 ? (
            <p>Export is available after a Checker decision.</p>
          ) : (
            <ul className="table-list">
              {exportable.map((item) => (
                <li key={item.id}>
                  {item.reviewReference} · {item.label}
                  <div className="primary-action actions">
                    <button
                      className="primary"
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => void download(item.id, item.reviewReference)}
                    >
                      Download evidence bundle for {item.reviewReference}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : (
        <p className="meta">This role can read the timeline. Export is Checker-only.</p>
      )}
    </>
  );
}
