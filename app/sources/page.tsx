import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  ExternalLink,
  LibraryBig,
} from "lucide-react";
import { collectionCounts as counts, lessons, sources } from "@/lib/catalog";
import { TopicDiagram } from "@/components/diagrams";
import bookIndex from "@/data/book-index.json";
import type { Illustration, Track } from "@/lib/types";

export const metadata = { title: "Sources and credits" };
const collections: {
  id: keyof typeof sources;
  track: Track;
  art: Illustration;
  detail: string;
  count: string;
  href: string;
  action: string;
}[] = [
  {
    id: "patterns",
    track: "patterns",
    art: "replication",
    detail:
      "Unmesh Joshi’s catalog on Martin Fowler’s site collects recurring ways to coordinate machines, replicate history, and keep time.",
    count: counts.patterns + " patterns",
    href: "/collections/patterns",
    action: "Browse patterns",
  },
  {
    id: "reliability",
    track: "reliability",
    art: "shield",
    detail:
      "Google’s book follows a service from design and implementation through operation, recovery, and the organization that supports it.",
    count: "21 chapters · conclusion · appendix",
    href: "/collections/reliability",
    action: "Browse book lessons",
  },
  {
    id: "fundamentals",
    track: "fundamentals",
    art: "balance",
    detail:
      "Sam Rose’s illustrated essays, including his work for Encore and ngrok, explore the mechanics behind everyday software.",
    count:
      counts.fundamentals +
      " visual essays · " +
      counts.archive +
      " archive posts",
    href: "/collections/fundamentals",
    action: "Browse visual essays",
  },
  {
    id: "blogs",
    track: "patterns",
    art: "partition",
    detail:
      "Kilim Choi and contributors maintain a reading directory of companies, individuals, groups, and technologies.",
    count: counts.blogs + " listings",
    href: "/engineering-blogs",
    action: "Open the directory",
  },
  {
    id: "system-design",
    track: "system-design",
    art: "layers",
    detail:
      "Original design lessons and service case studies draw on protocol specifications, database documentation, and engineering field guides. Capacity figures are worked examples.",
    count: counts["system-design"] + " lessons · 10 case studies included",
    href: "/collections/system-design",
    action: "Open System Design",
  },
  {
    id: "ai-engineering",
    track: "ai-engineering",
    art: "layers",
    detail:
      "Research papers, model documentation and engineering guides inform lessons on learning, language models, retrieval, production operations and agent design. The numbers in examples are illustrative.",
    count: counts["ai-engineering"] + " lessons · 3 case studies included",
    href: "/collections/ai-engineering",
    action: "Open AI Engineering",
  },
  {
    id: "agentic-system-design",
    track: "agentic-system-design",
    art: "flow",
    detail:
      "Trace how an agent uses tools, resumes work and proves a task is complete through protocol specifications and engineering reports.",
    count: counts["agentic-system-design"] + " lessons · 1 case study included",
    href: "/collections/agentic-system-design",
    action: "Open Agentic System Design",
  },
  {
    id: "design-patterns",
    track: "design-patterns",
    art: "flow",
    detail:
      "Statechart specifications and object-oriented pattern references inform the theory, transition diagrams and implementation choices in this collection.",
    count: counts["design-patterns"] + " lessons",
    href: "/collections/design-patterns",
    action: "Open Design Patterns",
  },
];
const samExtras = [
  ["All posts", "https://samwho.dev/blog"],
  ["Internet reading list", "https://samwho.dev/links"],
  ["JavaScript dates quiz", "https://jsdate.wtf"],
  ["Email quiz", "https://e-mail.wtf"],
  ["Code projects", "https://github.com/samwho"],
  ["Spacer", "https://github.com/samwho/spacer"],
  ["Visualisations", "https://github.com/samwho/visualisations"],
  ["hmm", "https://github.com/samwho/hmm"],
  ["Webernetes", "https://github.com/ngrok/webernetes"],
  ["Newsletter archive", "https://newsletter.samwho.dev/archive/"],
];
export default function SourcesPage() {
  return (
    <div className="shell subpage">
      <div className="page-intro">
        <div className="eyebrow">
          <LibraryBig size={14} /> Source library
        </div>
        <h1>
          Original <em>sources.</em>
        </h1>
        <p>
          The readings behind Systems Atlas. Each lesson pairs an original
          explanation and worked example with its technical references.
        </p>
      </div>
      <div className="source-grid">
        {collections.map((c) => (
          <article key={c.id} className={"source-card " + c.track}>
            <div className="source-thumb card-artboard">
              <TopicDiagram kind={c.art} track={c.track} />
            </div>
            <div className="source-info">
              <span className="track-label">
                <i />
                {c.count}
              </span>
              <h2>{sources[c.id].name}</h2>
              <span className="source-author">{sources[c.id].author}</span>
              <p>{c.detail}</p>
              <div className="source-links">
                <Link href={c.href}>
                  {c.action}
                  <ArrowRight size={14} />
                </Link>
                {sources[c.id].url.startsWith("/sources#") ? (
                  <a href={sources[c.id].url.slice("/sources".length)}>
                    Technical references <ChevronRight size={12} />
                  </a>
                ) : (
                  <a href={sources[c.id].url} target="_blank" rel="noreferrer">
                    Original source
                    <ExternalLink size={12} />
                  </a>
                )}
                {c.id === "fundamentals" && (
                  <Link href="/archive">
                    Essay archive
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="source-appendix">
        <h2>Source indexes</h2>
        {(
          [
            "system-design",
            "ai-engineering",
            "agentic-system-design",
            "design-patterns",
          ] as const
        ).map((track) => (
          <details
            key={track}
            className="outline-section"
            id={sources[track].url.split("#")[1]}
          >
            <summary>
              <ChevronRight size={15} />
              <span>
                {sources[track].name.replace(" reading list", "")} technical
                references by lesson
              </span>
            </summary>
            <div className="source-index-list">
              {lessons
                .filter((lesson) => lesson.track === track)
                .map((lesson) => (
                  <a
                    key={lesson.slug}
                    href={lesson.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {lesson.title} · {lesson.sourceTitle}{" "}
                    <ArrowUpRight size={12} />
                  </a>
                ))}
            </div>
          </details>
        ))}
        <details className="outline-section">
          <summary>
            <ChevronRight size={15} />
            <span>Book parts, front matter, and reference material</span>
          </summary>
          <div className="source-index-list">
            {bookIndex.map((item, i) => (
              <a key={i} href={item.url} target="_blank" rel="noreferrer">
                {item.title}
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </details>
        <details className="outline-section">
          <summary>
            <ChevronRight size={15} />
            <span>Sam Rose’s projects and further reading</span>
          </summary>
          <div className="source-index-list">
            {samExtras.map(([title, url]) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                {title}
                <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </details>
      </div>
      <div className="credits-note">
        <BookOpen size={17} />
        <div>
          <p>
            Systems Atlas is an independent learning resource. The diagrams,
            examples, and explanatory notes were created for this guide. The
            engineering blog directory is adapted from the authors’ list and
            shared under its original license.
          </p>
          <div className="source-links">
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noreferrer"
            >
              Directory license · CC BY-SA 4.0 <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
