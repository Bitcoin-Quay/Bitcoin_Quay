"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StatusMark } from "@/components/status-mark";
import { labJson } from "@/lib/api";
import type { LabRequest } from "@/lib/types";

export default function ApprovalsPage() {
  const [pending, setPending] = useState<LabRequest[]>([]);
  const [requests, setRequests] = useState<LabRequest[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    labJson<{ pending: LabRequest[]; requests: LabRequest[] }>("/api/requests")
      .then((body) => {
        setPending(body.pending);
        setRequests(body.requests);
      })
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Approvals could not load."),
      );
  }, []);

  return (
    <>
      <p className="kicker">Queue</p>
      <h1>Approvals</h1>
      <p className="lede">
        Pending items come from the kernel intent list. Approved is not connected.
        Denied is not connected. There is no execution control.
      </p>
      {error ? (
        <div className="error" role="alert">
          {error}
        </div>
      ) : null}
      <h2>Pending</h2>
      {pending.length === 0 ? (
        <p>
          <StatusMark cue="Empty" label="No pending reviews" />
        </p>
      ) : (
        <ul className="table-list">
          {pending.map((item) => (
            <li key={item.id}>
              <Link href={`/approvals/${item.id}`}>
                {item.reviewReference} · {item.connector}
              </Link>
              <p className="meta">
                Requester {item.requester} · {item.requestedAt ?? "time on evidence"}
              </p>
              <StatusMark cue="Pending" label={item.label} />
            </li>
          ))}
        </ul>
      )}
      <h2>All requests</h2>
      {requests.length === 0 ? (
        <p>No requests in this lab yet.</p>
      ) : (
        <ul className="table-list">
          {requests.map((item) => (
            <li key={item.id}>
              <Link href={`/approvals/${item.id}`}>
                {item.reviewReference} · {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
