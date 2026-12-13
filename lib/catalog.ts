import tasks from "@/data/course-steps.json";
import projects from "@/data/course-projects.json";
import patterns from "@/data/patterns.json";
import reliability from "@/data/reliability.json";
import fundamentals from "@/data/fundamentals.json";
import systemDesign from "@/data/system-design.json";
import aiEngineering from "@/data/ai-engineering.json";
import agenticDesign from "@/data/agentic-system-design.json";
import designPatterns from "@/data/design-patterns.json";
import archive from "@/data/archive.json";
import blogs from "@/data/blogs.json";
import vocabularyData from "@/data/vocabulary.json";
import variations from "@/data/variations.json";
import { collectionIds, collections } from "./collections";
import { experimentTitles, isExperiment } from "./experiments";
import { designTopologies } from "./design-topologies";
import {
  designCollection,
  exampleHref,
  fundamentalLessons,
  getFoundation,
  primer,
} from "./design-curriculum";
import {
  tracks,
  type Lesson,
  type SearchEntry,
  type Section,
  type TopicCard,
} from "./types";

export const lessons = [
  ...patterns,
  ...reliability,
  ...fundamentals,
  ...systemDesign,
  ...aiEngineering,
  ...agenticDesign,
  ...designPatterns,
] as Lesson[];
const highlighted = [
  "leader-and-followers",
  "design-for-resilience",
  "load-balancing",
  "design-requirements",
  "ai-attention",
  "pattern-state-machines",
  "ai-orchestration",
  "majority-quorum",
  "least-privilege",
  "bloom-filters",
  "write-ahead-log",
  "design-for-recovery",
  "retries",
];
const bySlug = new Map(lessons.map((lesson) => [lesson.slug, lesson]));
export const orderedLessons = [
  ...highlighted.map((slug) => bySlug.get(slug)!),
  ...lessons.filter((lesson) => !highlighted.includes(lesson.slug)),
];
export const topicCards: TopicCard[] = orderedLessons.map(
  ({ slug, title, track, illustration, summary, order, designBrief }) => ({
    slug,
    title,
    track,
    illustration,
    summary,
    order,
    ...((track === "ai-engineering" || track === "agentic-system-design") &&
      designBrief && { format: "Case study" as const }),
    ...(track === "system-design" && {
      format: designBrief ? ("Case study" as const) : ("Fundamental" as const),
    }),
  }),
);
export const workedExampleCards: TopicCard[] = fundamentalLessons.map(
  (lesson) => ({
    slug: lesson.slug + "/example",
    title: lesson.scenario,
    track: lesson.track,
    illustration: lesson.illustration,
    summary: lesson.idea,
    order: lesson.order,
    format: "Worked example",
  }),
);
export const getLesson = (slug: string) => bySlug.get(slug);
export const vocabulary: Record<
  string,
  { definition: string; lesson: string }
> = vocabularyData;
export const termId = (name: string) =>
  "term-" + name.toLowerCase().replace(/\s+/g, "-");
export const collectionCounts = {
  patterns: patterns.length,
  reliability: reliability.length,
  fundamentals: fundamentals.length,
  "system-design": systemDesign.length,
  "ai-engineering": aiEngineering.length,
  "agentic-system-design": agenticDesign.length,
  "design-patterns": designPatterns.length,
  blogs: blogs.length,
  archive: archive.length,
};
export const sources = {
  "agentic-system-design": {
    name: "Agentic System Design reading list",
    author: "Systems Atlas",
    url: "/sources#agentic-references",
  },
  "ai-engineering": {
    name: "AI Engineering reading list",
    author: "Systems Atlas",
    url: "/sources#ai-references",
  },
  "design-patterns": {
    name: "Design Patterns reading list",
    author: "Systems Atlas",
    url: "/sources#pattern-references",
  },
  "system-design": {
    name: "System Design reading list",
    author: "Systems Atlas",
    url: "/sources#design-references",
  },
  patterns: {
    name: "Patterns of Distributed Systems",
    author: "Unmesh Joshi",
    url: "https://martinfowler.com/articles/patterns-of-distributed-systems/",
  },
  reliability: {
    name: "Building Secure and Reliable Systems",
    author: "Google",
    url: "https://google.github.io/building-secure-and-reliable-systems/raw/toc.html",
  },
  fundamentals: {
    name: "Visual essays",
    author: "Sam Rose",
    url: "https://samwho.dev/",
  },
  blogs: {
    name: "Engineering Blogs",
    author: "Kilim Choi and contributors",
    url: "https://github.com/kilimchoi/engineering-blogs",
  },
};

const aliases: Record<string, string[]> = {
  "ai-rag": ["rag", "retrieval augmented generation"],
  "ai-grounding": ["grounded generation"],
  "ai-evals": ["evals", "eval", "evaluation", "evaluation engineering"],
  "ai-context-engineering": [
    "context eng",
    "context engineering",
    "context management",
  ],
  "ai-harness": [
    "harness",
    "agent harness",
    "harness engineering",
    "agent runtime",
  ],
  "ai-mcp": ["mcp", "model context protocol"],
  "ai-rl": ["rl", "bandits"],
  "ai-inference": ["kv cache", "inference optimization", "gqa"],
  "ai-vector-search": ["hnsw", "ann", "vector search"],
  "ai-post-training": ["dpo", "rlhf"],
  "ai-attention": ["self attention", "QKV", "scaled dot product"],
  "ai-orchestration": ["agentic system design", "agent loop", "tool use"],
  "ai-multi-agent": [
    "multi agent systems",
    "multiagent",
    "orchestrator workers",
  ],
  "ai-tuning": ["LoRA", "DPO", "PEFT", "SFT"],
  "ai-hybrid": ["RRF", "vector search"],
  "pattern-state-machines": [
    "state machine",
    "FSM",
    "automata",
    "finite automaton",
    "state diagram",
  ],
  "pattern-hierarchy": ["statecharts", "hierarchical state machine"],
  "design-capacity": [
    "back of the envelope",
    "qps",
    "rps",
    "little's law",
    "capacity planning",
  ],
  "design-rate-limiting": ["rate limiter", "token bucket", "quotas"],
  "design-data-models": [
    "sql vs nosql",
    "database selection",
    "relational",
    "document database",
  ],
  "design-consistency": [
    "cap theorem",
    "eventual consistency",
    "linearizability",
    "read your writes",
  ],
  "design-workflows": ["sagas", "transactional outbox", "event driven"],
  "design-regions": ["multi-region", "RTO", "RPO", "disaster recovery"],
  "design-url-shortener": ["tinyurl", "short url", "link shortener"],
  "design-chat": ["instant messaging", "chat application", "websocket"],
  "design-feed": ["news feed", "social timeline", "fanout", "fan-out"],
  "design-media": ["video streaming", "VOD", "HLS", "CDN"],
  "design-ticketing": ["ticket booking", "seat reservation"],
  "design-file-sync": ["file sharing", "cloud drive", "file storage"],
  "design-metrics": ["time series", "tsdb", "telemetry"],
  "leader-and-followers": [
    "primary replica",
    "single leader replication",
    "leader follower",
  ],
  "two-phase-commit": ["2pc", "distributed transaction", "atomic commitment"],
  "write-ahead-log": ["wal", "redo log", "crash recovery"],
  "hybrid-clock": ["hlc", "hybrid logical clock"],
  "clock-bound-wait": ["clock uncertainty", "commit wait"],
  "denial-of-service-defense": [
    "dos",
    "ddos",
    "overload defense",
    "load shedding",
  ],
  "least-privilege": ["zero trust", "access control", "authorization"],
  "operating-a-certificate-authority": [
    "ca",
    "pki",
    "certificate signing",
    "tls",
  ],
  retries: ["exponential backoff", "jitter", "retry budget"],
  "load-balancing": ["load balancer", "routing", "round robin", "ewma"],
  "idempotent-receiver": ["idempotency", "deduplication"],
  "version-vector": ["vector clocks", "causal concurrency"],
  "kubernetes-probes": [
    "k8s",
    "kubelet",
    "health checks",
    "liveness",
    "readiness",
  ],
  "disaster-planning": ["sre", "incident response", "disaster recovery"],
  "prompt-caching": ["llm", "kv cache", "prefill"],
  quantization: ["llm", "weight precision", "int8", "int4"],
};

export function searchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [
    ...collectionIds.flatMap((id) =>
      collections[id].parts.map((part, index) => ({
        title: part.title,
        detail: collections[id].title + " · " + part.introduction,
        href:
          "/collections/" + id + "#" + (part.anchor ?? "part-" + (index + 1)),
        type: "Collection" as const,
      })),
    ),
    ...collectionIds.map((id) => ({
      title: collections[id].title,
      detail: collections[id].description,
      terms: collections[id].parts.map((part) => part.title).join(" "),
      href: "/collections/" + id,
      type: "Collection" as const,
    })),
    {
      title: primer.title,
      detail: "System Design fundamentals · " + primer.summary,
      href: primer.href,
      type: "Lesson",
      aliases: ["system design primer", "system design fundamentals"],
    },
    {
      title: "System Design use cases & examples",
      detail: "Worked examples and end-to-end service designs",
      href: designCollection + "#applications",
      type: "Collection",
    },
    {
      title: "Engineering blog directory",
      detail: "Companies, authors, groups, and technologies",
      href: "/engineering-blogs",
      type: "Collection",
    },
    {
      title: "Sam Rose’s archive",
      detail: "Earlier essays, engineering notes, and personal writing",
      href: "/archive",
      type: "Collection",
    },
  ];
  for (const track of collectionIds) {
    const project = projects[track];
    entries.push({
      title: project.exam,
      detail: collections[track].title + " · Final project",
      terms: project.title + " " + project.brief,
      href: "/collections/" + track + "#final-project",
      type: "Section",
    });
  }
  for (const lesson of orderedLessons) {
    const url = "/learn/" + lesson.slug;
    const foundation = getFoundation(lesson.slug);
    const appliedUrl = foundation ? exampleHref(lesson.slug) : url;
    for (const key of foundation
      ? [lesson.slug, lesson.slug + "/example"]
      : [lesson.slug]) {
      const task = tasks[key as keyof typeof tasks];
      entries.push({
        title: task.title,
        detail: projects[lesson.track].title + " · Course project",
        terms: task.prompt + " " + task.explanation,
        href: "/learn/" + key + "#course-project",
        type: "Section",
      });
    }
    if (isExperiment(lesson.slug)) {
      entries.push({
        title: experimentTitles[lesson.slug],
        detail: lesson.title + " · Interactive experiment",
        href: appliedUrl + "#experiment",
        terms: "hands-on lab simulation " + lesson.title,
        type: "Example",
      });
    }
    const variation = variations[lesson.slug as keyof typeof variations];
    entries.push({
      title: variation.question,
      detail: lesson.title + " · Change one condition",
      terms: variation.reason,
      href: appliedUrl + "#prediction",
      type: "Section",
    });
    const appliedTerms = [
      lesson.idea,
      lesson.guide.heading,
      ...lesson.guide.paragraphs,
      lesson.guide.question,
      lesson.guide.answer,
      ...lesson.guide.terms,
      ...(lesson.execution
        ? [lesson.execution.principle, ...lesson.execution.lines]
        : []),
      lesson.tradeoff,
      ...Object.values(lesson.designBrief ?? {}),
      ...lesson.steps.map((s) => s.detail),
    ].join(" ");
    entries.push({
      title: lesson.title,
      detail: [
        tracks[lesson.track].name,
        lesson.sourceTitle,
        lesson.summary,
      ].join(" · "),
      aliases: aliases[lesson.slug],
      terms: foundation
        ? [
            foundation.definition,
            foundation.heading,
            foundation.mechanism,
            foundation.decision,
            foundation.model.title,
            ...foundation.model.items.flatMap((item) => [
              item.term,
              item.detail,
            ]),
            foundation.detail?.heading,
            foundation.detail?.body,
            foundation.question,
            foundation.answer,
            ...lesson.guide.terms,
          ].join(" ")
        : appliedTerms,
      href: url,
      type: "Lesson",
    });
    if (foundation)
      entries.push({
        title: lesson.scenario,
        detail: "System Design worked example · " + lesson.title,
        terms: appliedTerms,
        href: appliedUrl,
        type: "Example",
      });
    if (designTopologies[lesson.slug]) {
      const graph = designTopologies[lesson.slug];
      entries.push({
        title: graph.heading,
        detail: lesson.title + " · Architecture diagrams",
        terms: [
          graph.boundary.label,
          ...graph.nodes.map((n) => n.label),
          ...graph.traces.map((t) => t.name),
          ...graph.edges.map((e) => e.label),
        ].join(" "),
        href: appliedUrl + "#architecture",
        type: "Diagram",
      });
    }
    function addSections(sections: Section[], prefix: string) {
      sections.forEach((section, index) => {
        const id = prefix + "-" + index;
        entries.push({
          title: section.title,
          detail: lesson.title + " · " + (section.note || lesson.sourceTitle),
          href: appliedUrl + "#" + id,
          type: "Section",
        });
        if (section.children) addSections(section.children, id);
      });
    }
    addSections(lesson.sections, "section");
  }
  for (const [name, term] of Object.entries(vocabulary))
    entries.push({
      title: name,
      detail: term.definition,
      href: "/glossary?q=" + encodeURIComponent(name) + "#" + termId(name),
      type: "Term",
    });
  for (const post of archive)
    entries.push({
      title: post.title,
      detail: [
        post.theme,
        post.note,
        ...post.parts.map((part) => part.title),
      ].join(" · "),
      href: "/archive?q=" + encodeURIComponent(post.title),
      type: "Archive",
    });
  for (const blog of blogs)
    entries.push({
      title: blog.name,
      detail: blog.group + " · " + new URL(blog.url).hostname,
      href: "/engineering-blogs?q=" + encodeURIComponent(blog.name),
      type: "Blog",
    });
  return entries;
}
