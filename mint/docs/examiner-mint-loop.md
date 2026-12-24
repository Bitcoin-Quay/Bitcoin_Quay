# Examiner mint loop

Two tenant types share one **core-query** totals JSON format. This playbook is the joined path for the enclosed mint lab.

## Tenant types

| Tenant | Profile | Core-query file | Mint doors |
| --- | --- | --- | --- |
| Governance-only | `credit-union` | Not required — enroll `core-query` with a vendor decision id | None |
| Mint lab | `credit-union-mint` | Read-only totals JSON for `mint-auditor` | Enclosed sidecar in `mint/` |

The loopback staff console is locked to `credit-union` (governance-only). It does not promise mint doors or member pay.

## Enrollment (governance)

1. Maker and Checker approve an `integration` intent on connector `core-query` with a **vendor decision id** (Galoy preferred producer id when Galoy writes the file).
2. Evidence records enrollment only — no live desk token, Lightning quote, or ACH file.

## Recurring reconciliation (mint lab)

1. Member receive through the enclosure (desk settles; core credits the masked member id).
2. The core (or lab stand-in) exports totals JSON: `unit`, `member_liabilities_minor`, `net_settled_minor`, `closed_minor` — see [`fixtures/core-query/`](../fixtures/core-query/README.md).
3. `mint-auditor --core-totals <path>` compares `net_settled_minor` and `closed_minor` to mint enclosure books.
4. Mismatches surface as `core_total_mismatch` in the examiner export.

Fixtures:

- `totals.match.json` — reconciles with a single issued receive of 1 500 sat after opening balance 23 500.
- `totals.mismatch.json` — intentional drift for examiner drills.

## One command (loopback)

From the repository root:

```bash
./mint/lab/examiner-mint-loop.sh          # match fixture, prints examiner-export=… path
./mint/lab/examiner-mint-loop.sh mismatch # reports core_total_mismatch, exit 3
```

The script runs `mint-lab` in-process (fake Lightning, no live BLVM node). It refuses to run if regtest RPC ports are already bound.

Equivalent tests:

```bash
cargo test -p mint-lab --test examiner_loop
```

## Explicitly out of scope

- Live Galoy sandbox or vendored core
- Member identifiers in exports
- Invoices, desk payout loops, or certification claims

This describes control design, not SOC, PCI, or NACHA compliance.