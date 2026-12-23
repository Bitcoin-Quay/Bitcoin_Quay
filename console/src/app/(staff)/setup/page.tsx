"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StatusMark } from "@/components/status-mark";
import { ApiError, labJson } from "@/lib/api";
import { nodeCue, type Setup } from "@/lib/types";

export default function SetupPage() {
  const [setup, setSetup] = useState<Setup | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    labJson<Setup>("/api/setup")
      .then(setSetup)
      .catch((err: unknown) => {
        setError(
          err instanceof ApiError
            ? err.message
            : "Setup could not load. The store may have failed closed.",
        );
      });
  }, []);

  if (error) {
    return (
      <>
        <h1>Setup</h1>
        <div className="error" role="alert">
          {error}
        </div>
      </>
    );
  }

  if (!setup) {
    return <p>Loading setup…</p>;
  }

  const sampleReady = setup.ready && setup.node.state !== "unsupported";

  return (
    <>
      <p className="kicker">Readiness</p>
      <h1>Setup</h1>
      <p className="lede">
        Numbered checks for this loopback lab. Run a sample approval opens Add-ons.
        It does not create or decide a request.
      </p>
      <ol className="checklist">
        <li>
          <span className="step" aria-hidden="true">
            1
          </span>
          <div>
            <strong>Profile</strong>
            <p>
              Locked to {setup.profile}. Not an editable policy control.
            </p>
            {setup.governanceOnly ? (
              <p>{setup.governanceOnly.summary}</p>
            ) : null}
          </div>
        </li>
        <li>
          <span className="step" aria-hidden="true">
            2
          </span>
          <div>
            <strong>Node</strong>
            <p>
              <StatusMark cue={nodeCue(setup.node.state)} label={setup.node.label} />
            </p>
            {setup.node.state === "unsupported" ? (
              <p>Unsupported networks are never ready. This lab rejects mainnet.</p>
            ) : null}
          </div>
        </li>
        <li>
          <span className="step" aria-hidden="true">
            3
          </span>
          <div>
            <strong>Separate staff roles</strong>
            <p>
              {setup.rolesReady
                ? "Maker, Checker, and Viewer secrets are provisioned."
                : "Roles are incomplete. Re-run the bootstrap CLI."}
            </p>
          </div>
        </li>
        <li>
          <span className="step" aria-hidden="true">
            4
          </span>
          <div>
            <strong>Evidence baseline</strong>
            <p>
              {setup.evidence.state === "empty" ? (
                <StatusMark cue="Empty" label="No recorded events" />
              ) : (
                <StatusMark cue="Verified" label="Ledger verifies" />
              )}
            </p>
            <p className="meta">Checked {setup.evidence.checkedAt}</p>
          </div>
        </li>
      </ol>
      <div className="primary-action actions">
        <Link
          className="button primary"
          href="/add-ons"
          aria-disabled={!sampleReady}
        >
          Run a sample approval
        </Link>
      </div>
      {!sampleReady ? (
        <p>The sample path waits until this lab is ready and the network is supported.</p>
      ) : null}
    </>
  );
}
