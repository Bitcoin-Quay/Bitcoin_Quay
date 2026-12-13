"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useLabSession } from "@/components/staff-shell";
import { StatusMark } from "@/components/status-mark";
import { ApiError, labJson } from "@/lib/api";
import type { CatalogItem, LabRequest } from "@/lib/types";

export default function AddOnsPage() {
  const session = useLabSession();
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [reference, setReference] = useState("LAB-0042");
  const [error, setError] = useState<string | null>(null);
  const [created, setCreated] = useState<LabRequest | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    labJson<{ items: CatalogItem[] }>("/api/catalog")
      .then((body) => setItems(body.items))
      .catch((err: unknown) =>
        setError(err instanceof Error ? err.message : "Catalog could not load."),
      );
  }, []);

  async function requestApproval(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const item = await labJson<LabRequest>("/api/requests", {
        method: "POST",
        body: JSON.stringify({
          connector: "core-query",
          reviewReference: reference,
        }),
      });
      setCreated(item);
      const catalog = await labJson<{ items: CatalogItem[] }>("/api/catalog");
      setItems(catalog.items);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "The request was not accepted.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <p className="kicker">Discovery</p>
      <h1>Add-ons</h1>
      <p className="lede">
        Only read-only core reporting can be requested in this lab. A listing is
        discovery, not institutional authorization. Never Install. Galoy is an
        example producer in explanatory copy, not a connected vendor.
      </p>
      {error ? (
        <div className="error" role="alert">
          {error}
        </div>
      ) : null}
      <div className="cards">
        {items.map((item) => {
          const latest = item.latestRequest ?? created;
          return (
            <article className="card" key={item.connector}>
              <h2>{item.title}</h2>
              <p>{item.scope}</p>
              <p>{item.note}</p>
              <p>
                <StatusMark cue="Not connected" label={item.status} />
              </p>
              {item.requestable ? (
                <>
                  {latest ? (
                    <p>
                      Latest request {latest.reviewReference}:{" "}
                      <StatusMark
                        cue={latest.status}
                        label={latest.label}
                      />{" "}
                      <Link href={`/approvals/${latest.id}`}>Open request</Link>
                    </p>
                  ) : null}
                  {session.capabilities.create ? (
                    <form onSubmit={(event) => void requestApproval(event)}>
                      <p>
                        <label htmlFor="review-reference">
                          Credit union review reference
                        </label>
                        <input
                          id="review-reference"
                          name="reviewReference"
                          value={reference}
                          onChange={(event) => setReference(event.target.value)}
                          autoComplete="off"
                          spellCheck={false}
                        />
                      </p>
                      <div className="primary-action actions">
                        <button className="primary" type="submit" disabled={busy}>
                          Request approval
                        </button>
                      </div>
                    </form>
                  ) : (
                    <p className="meta">Only Maker can request approval in this lab.</p>
                  )}
                </>
              ) : (
                <p className="meta">Non-actionable in this lab.</p>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
