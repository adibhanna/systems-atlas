export type Track = "patterns" | "reliability" | "fundamentals";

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
  tradeoff: string;
  source: string;
  sourceTitle: string;
  sections: Section[];
  order: number;
};

export type TopicCard = Pick<
  Lesson,
  "slug" | "title" | "track" | "illustration" | "summary" | "order"
>;
export type SearchEntry = {
  terms?: string;
  aliases?: string[];
  title: string;
  detail: string;
  href: string;
  type: "Lesson" | "Section" | "Blog" | "Archive" | "Collection" | "Term";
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
};
