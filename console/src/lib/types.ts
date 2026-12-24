export type LabRole = "maker" | "checker" | "viewer";

export type Capabilities = {
  create: boolean;
  decide: boolean;
  export: boolean;
};

export type Session = {
  role: LabRole;
  csrf: string;
  capabilities: Capabilities;
};

export type NodeState = "simulated" | "verified" | "unverified" | "unsupported";

export type Setup = {
  mode: "lab";
  profile: string;
  governanceOnly?: {
    summary: string;
  };
  rolesReady: boolean;
  ready: boolean;
  banner: string;
  node: {
    state: NodeState;
    network: string | null;
    version: string | null;
    label: string;
  };
  evidence: {
    state: "empty" | "verified";
    checkedAt: string;
    events: number;
    intents: number;
    headHash: string;
  };
};

export type LabRequest = {
  id: string;
  connector: string | null;
  reviewReference: string | null;
  requester: string;
  status: "pending" | "approved" | "denied";
  label: string;
  connection: string;
  kind: string;
  requestedAt: string | null;
  decidedAt: string | null;
  decidedBy: string | null;
};

export type CatalogItem = {
  connector: string;
  title: string;
  scope: string;
  note: string;
  status: string;
  requestable: boolean;
  latestRequest?: LabRequest;
};

export type EvidenceEvent = {
  seq: number;
  at: string;
  actorId: string;
  role: string;
  kind: string;
  intentId: string;
  reviewReference: string | null;
  detail: string;
  connector: string | null;
};

export type EvidencePayload = {
  verified: boolean;
  profile: string;
  events: EvidenceEvent[];
  intents: number;
  headHash: string;
  canExport: boolean;
  pendingCount: number;
};

export function roleLabel(role: LabRole): string {
  switch (role) {
    case "maker":
      return "Requester (Maker)";
    case "checker":
      return "Independent reviewer (Checker)";
    case "viewer":
      return "Evidence viewer";
    default: {
      const exhaustive: never = role;
      return exhaustive;
    }
  }
}

export function nodeCue(state: NodeState): string {
  switch (state) {
    case "simulated":
      return "Simulated";
    case "verified":
      return "Verified";
    case "unverified":
      return "Not verified";
    case "unsupported":
      return "Unsupported";
    default: {
      const exhaustive: never = state;
      return exhaustive;
    }
  }
}
