export type Track =
  | "patterns"
  | "reliability"
  | "fundamentals"
  | "system-design"
  | "ai-engineering"
  | "agentic-system-design"
  | "design-patterns";

export type Illustration =
  | "cluster"
  | "replication"
  | "quorum"
  | "partition"
  | "clock"
  | "log"
  | "flow"
  | "shield"
  | "layers"
  | "scope"
  | "signal"
  | "balance"
  | "memory"
  | "hash"
  | "tape"
  | "curve"
  | "sample";

export type ExampleStep = { label: string; detail: string };
export type Section = {
  title: string;
  url: string;
  note?: string;
  children?: Section[];
};
export type Lesson = {
  slug: string;
  title: string;
  track: Track;
  illustration: Illustration;
  summary: string;
  idea: string;
  guide: {
    heading: string;
    paragraphs: string[];
    question: string;
    answer: string;
    terms: string[];
  };
  scenario: string;
  steps: ExampleStep[];
  execution?: { principle: string; lines: string[] };
  tradeoff: string;
  source: string;
  sourceTitle: string;
  sections: Section[];
  order: number;
  related?: string[];
  designBrief?: {
    requirements: string;
    api: string;
    data: string;
    path: string;
    scale: string;
    recovery: string;
  };
};

export type TopicCard = Pick<
  Lesson,
  "slug" | "title" | "track" | "illustration" | "summary" | "order"
> & { format?: "Fundamental" | "Worked example" | "Case study" };
export type SearchEntry = {
  terms?: string;
  aliases?: string[];
  title: string;
  detail: string;
  href: string;
  type:
    | "Lesson"
    | "Example"
    | "Section"
    | "Diagram"
    | "Blog"
    | "Archive"
    | "Collection"
    | "Term";
};
export const tracks: Record<
  Track,
  { short: string; name: string; color: string }
> = {
  patterns: {
    short: "Distributed systems",
    name: "Distributed systems",
    color: "#2948ab",
  },
  reliability: {
    short: "Security & reliability",
    name: "Security & reliability",
    color: "#12604b",
  },
  fundamentals: {
    short: "Fundamentals",
    name: "Fundamentals",
    color: "#99441e",
  },
  "system-design": {
    short: "System Design",
    name: "System Design",
    color: "#584383",
  },
  "ai-engineering": {
    short: "AI Engineering",
    name: "AI Engineering",
    color: "#923553",
  },
  "agentic-system-design": {
    short: "Agentic System Design",
    name: "Agentic System Design",
    color: "#245082",
  },
  "design-patterns": {
    short: "Design Patterns",
    name: "Design Patterns",
    color: "#096270",
  },
};
