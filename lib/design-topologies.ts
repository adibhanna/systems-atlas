import diagrams from "@/data/architectures.json";

export type NodeKind =
  | "client"
  | "cache"
  | "service"
  | "store"
  | "external"
  | "gateway"
  | "worker"
  | "index"
  | "queue"
  | "monitor";
export type DesignNode = { id: string; label: string; kind: NodeKind; column: number; row: number };
export type Connection = {
  from: string;
  to: string;
  label: string;
  purpose: string;
  background?: boolean;
};
export type Exchange = { from: string; to: string; label: string; detail: string };
export type DesignTrace = { name: string; outcome: string; events: Exchange[] };
export type DesignTopology = {
  heading: string;
  intro: string;
  decision: string;
  boundary: { label: string; nodes: string[]; note: string };
  nodes: DesignNode[];
  edges: Connection[];
  traces: DesignTrace[];
};

export const designTopologies = diagrams as Record<string, DesignTopology>;
