import type { TopicCard, Track } from "./types";

export const collectionIds: Track[] = [
  "patterns",
  "reliability",
  "fundamentals",
  "system-design",
];

type Part = { title: string; introduction: string; orders: number[] };
type Collection = {
  title: string;
  description: string;
  introduction: string;
  firstLesson: string;
  parts: Part[];
};

export const collections: Record<Track, Collection> = {
  "system-design": {
    title: "System Design",
    description:
      "Design a service from the first requirement to the day a dependency fails.",
    introduction:
      "Start with a promise to a user. Estimate the traffic, choose who owns the data, and trace what happens when a machine goes quiet. Then put those decisions together in ten complete service designs.",
    firstLesson: "design-requirements",
    parts: [
      {
        title: "Frame the design",
        introduction:
          "Turn a product request into invariants, traffic estimates, latency budgets, and ownership boundaries.",
        orders: [1, 2, 3, 4],
      },
      {
        title: "Serve a request",
        introduction:
          "Follow a client from its first DNS lookup to an authorized response. Decide where to cache, how to page, and who waits during a burst.",
        orders: [5, 6, 7, 8],
      },
      {
        title: "Own and organize data",
        introduction:
          "Start from the queries, choose the record layout, and reason through a hot shard, a stale replica, and two competing writes.",
        orders: [9, 10, 11, 12, 13],
      },
      {
        title: "Move work through time",
        introduction:
          "Trace a message past a crash, an order across services, and a late event into a corrected report.",
        orders: [14, 15, 16],
      },
      {
        title: "Run and evolve the service",
        introduction:
          "Put recovery, observability, tenant isolation, migrations, cost, and the design review into the operating plan.",
        orders: [17, 18, 19, 20, 21, 22],
      },
      {
        title: "Case studies · serving content",
        introduction:
          "Design redirects, chat, feeds, streaming video, and product search. Each case includes a contract, a data model, and a failure exercise.",
        orders: [23, 24, 25, 26, 27],
      },
      {
        title: "Case studies · coordinating change",
        introduction:
          "Reserve a seat, post a transfer, sync a file, send a notification, and ingest metrics. Follow each acknowledgment back to the state that justifies it.",
        orders: [28, 29, 30, 31, 32],
      },
    ],
  },
  patterns: {
    title: "Distributed systems",
    description:
      "How machines share data, agree on an order, and keep working when a peer goes quiet.",
    introduction:
      "Follow a write from one machine to many. Along the way, decide which copy a reader can trust, who owns a piece of data, and what a timeout can actually tell you.",
    firstLesson: "leader-and-followers",
    parts: [
      {
        title: "Copying a history",
        introduction:
          "Start with a single writer and follow its changes through a log. Track which entries survive failure and which a reader can safely see.",
        orders: [1, 2, 3, 4, 5, 6, 7],
      },
      {
        title: "Choosing who is in charge",
        introduction:
          "A silent peer might still be alive. Work through the promises, votes, terms, and time limits that let a group coordinate through uncertainty.",
        orders: [8, 9, 10, 11, 12, 13, 14, 15],
      },
      {
        title: "Dividing data and keeping time",
        introduction:
          "Distribute keys across machines, then give versions enough information to explain where they belong in a history.",
        orders: [16, 17, 18, 19, 20, 21, 22],
      },
      {
        title: "Moving requests to completion",
        introduction:
          "Follow requests through sockets, batches, queues, retries, and transactions. Watch what happens when a response arrives late.",
        orders: [23, 24, 25, 26, 27, 28, 29, 30],
      },
    ],
  },
  reliability: {
    title: "Security & reliability",
    description:
      "How to limit access, contain failures, and bring a service back when something goes wrong.",
    introduction:
      "Trace a service through design, release, operation, and recovery. Google’s case studies connect each engineering choice to the people who have to keep the service running.",
    firstLesson: "security-and-reliability",
    parts: [
      {
        title: "Framing the problem",
        introduction:
          "Identify what needs protecting, who depends on it, and how an ordinary administrative action crosses a trust boundary.",
        orders: [1, 2, 3],
      },
      {
        title: "Designing the system",
        introduction:
          "Choose understandable boundaries, limit authority, and make change and recovery possible before the first incident.",
        orders: [4, 5, 6, 7, 8, 9, 10, 11],
      },
      {
        title: "Writing and shipping code",
        introduction:
          "Carry a safety property from a library interface to a test and into the exact artifact that reaches production.",
        orders: [12, 13, 14],
      },
      {
        title: "Operating under pressure",
        introduction:
          "Use observations to investigate, rehearse the response, coordinate decisions, and restore service with evidence.",
        orders: [15, 16, 17, 18],
      },
      {
        title: "Teams, culture, and risk",
        introduction:
          "Connect technical controls to the groups that own them. Use the risk appendix to choose which uncertainty to investigate next.",
        orders: [19, 20, 21, 23, 22],
      },
    ],
  },
  fundamentals: {
    title: "Computing fundamentals",
    description:
      "Build an intuition for the algorithms, queues, and memory beneath everyday software.",
    introduction:
      "Use small inputs you can follow by hand. Predict the next state, move the example forward, and see which details matter when the same idea runs at a larger scale.",
    firstLesson: "load-balancing",
    parts: [
      {
        title: "Requests in motion",
        introduction:
          "Follow a request from the balancer into a queue. See what changes when a client retries or a worker becomes unavailable.",
        orders: [1, 8, 9, 12],
      },
      {
        title: "Computing with limited space",
        introduction:
          "Count the work an algorithm performs, sample a stream, and see how compact representations trade exact answers for space.",
        orders: [2, 3, 4, 5, 6, 7],
      },
      {
        title: "Inside model inference",
        introduction:
          "Reuse a calculation for a shared prompt prefix and examine what disappears when model weights use fewer bits.",
        orders: [10, 11],
      },
    ],
  },
};

export function collectionParts(id: Track, cards: TopicCard[]) {
  const byOrder = new Map(
    cards.filter((card) => card.track === id).map((card) => [card.order, card]),
  );
  return collections[id].parts.map((part) => ({
    ...part,
    lessons: part.orders.map((order) => byOrder.get(order)!),
  }));
}

export function collectionPlate(id: Track) {
  return "/plates/" + id + (id === "system-design" ? ".svg" : ".webp");
}
