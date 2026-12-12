"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  DraftingCompass,
  BrainCircuit,
  Shapes,
  BookOpen,
  Bookmark,
  Grid2X2,
  List,
  Network,
  ShieldCheck,
} from "lucide-react";
import { tracks, type TopicCard, type Track } from "@/lib/types";
import { TopicDiagram } from "./diagrams";
import { BookmarkButton, useBookmarks } from "./bookmarks";

// Load the detailed drawings only when the reader opens a grid.
const LessonPreview = dynamic(() => import("./lesson-preview"));

const filters: { id: Track | "all"; label: string; icon: typeof Grid2X2 }[] = [
  { id: "all", label: "All topics", icon: Grid2X2 },
  { id: "patterns", label: "Distributed systems", icon: Network },
  { id: "reliability", label: "Security & reliability", icon: ShieldCheck },
  { id: "fundamentals", label: "Fundamentals", icon: Blocks },
  { id: "system-design", label: "System Design", icon: DraftingCompass },
  { id: "ai-engineering", label: "AI Engineering", icon: BrainCircuit },
  { id: "design-patterns", label: "Design Patterns", icon: Shapes },
];

export function LessonCard({
  lesson,
  compact = false,
}: {
  lesson: TopicCard;
  compact?: boolean;
}) {
  return (
    <article className={"topic-card " + lesson.track}>
      <Link href={"/learn/" + lesson.slug} className="card-link">
        <div className="card-artboard">
          {compact ? (
            <TopicDiagram kind={lesson.illustration} track={lesson.track} />
          ) : (
            <LessonPreview lesson={lesson} />
          )}
        </div>
        <div className="card-body">
          <div className="track-label">
            <i />
            {tracks[lesson.track].name}
            {lesson.format && " · " + lesson.format}
          </div>
          <h3>{lesson.title}</h3>
          <p>{lesson.summary}</p>
          <span className="card-open" aria-hidden="true">
            <ArrowUpRight size={17} />
          </span>
        </div>
      </Link>
      <BookmarkButton slug={lesson.slug} title={lesson.title} />
    </article>
  );
}

export function Library({
  cards,
  initialTrack = "all",
  dedicated = false,
}: {
  cards: TopicCard[];
  initialTrack?: Track | "all";
  dedicated?: boolean;
}) {
  const [filter, setFilter] = useState(initialTrack);
  const [view, setView] = useState<"grid" | "list">(
    dedicated ? "grid" : "list",
  );
  const [limit, setLimit] = useState(9);
  const items =
    filter === "all"
      ? cards
      : cards
          .filter((c) => c.track === filter)
          .sort((a, b) => a.order - b.order);
  function select(id: Track | "all") {
    setFilter(id);
    setLimit(9);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("track");
    else url.searchParams.set("track", id);
    url.hash = "library";
    window.history.replaceState(window.history.state, "", url);
  }
  return (
    <section
      className={"library shell" + (dedicated ? " dedicated-index" : "")}
      id="library"
      aria-labelledby="library-title"
    >
      <div className="section-head">
        <div className="heading-with-count">
          {dedicated ? (
            <h1 id="library-title">Lesson index</h1>
          ) : (
            <h2 id="library-title">Lesson index</h2>
          )}
        </div>
        <div className="view-controls">
          <span className="topic-count">{items.length} lessons</span>
          <span className="control-rule" />
          <button
            aria-label="Grid view"
            title="Grid view"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          >
            <Grid2X2 size={16} />
          </button>
          <button
            aria-label="List view"
            title="List view"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            <List size={18} />
          </button>
        </div>
      </div>
      <div className="filters" aria-label="Filter topics">
        {filters.map((f) => (
          <button
            key={f.id}
            className={f.id === filter ? "active" : ""}
            aria-pressed={f.id === filter}
            onClick={() => select(f.id)}
          >
            <f.icon size={14} />
            {f.label}
          </button>
        ))}
      </div>
      {(filter === "ai-engineering" || filter === "design-patterns") && (
        <Link href={"/collections/" + filter} className="library-course-link">
          Explore the {tracks[filter].name} syllabus <ArrowRight size={14} />
        </Link>
      )}
      {filter === "system-design" && (
        <Link href="/collections/system-design" className="library-course-link">
          Open the fundamentals-first syllabus <ArrowRight size={14} />
        </Link>
      )}
      <div className={"topic-grid " + (view === "list" ? "list-view" : "")}>
        {items.slice(0, limit).map((l) => (
          <LessonCard key={l.slug} lesson={l} compact={view === "list"} />
        ))}
      </div>
      <div className="load-row">
        <span className="mono">
          {Math.min(limit, items.length)} of {items.length} lessons
        </span>
        {limit < items.length && (
          <button
            className="btn btn-secondary"
            onClick={() => setLimit((n) => n + 9)}
          >
            Show more lessons <ArrowDown size={15} />
          </button>
        )}
      </div>
    </section>
  );
}

export function SavedLibrary({ cards }: { cards: TopicCard[] }) {
  const saved = useBookmarks(),
    items = saved
      .map((slug) => cards.find((l) => l.slug === slug))
      .filter((l): l is TopicCard => !!l);
  return (
    <div className="shell subpage">
      <div className="page-intro">
        <div className="eyebrow">
          <Bookmark size={14} /> Personal library
        </div>
        <h1>
          Reading <em>list.</em>
        </h1>
        <p>Lessons you’ve saved on this browser.</p>
      </div>
      {items.length ? (
        <div className="topic-grid">
          {items.map((l) => (
            <LessonCard key={l.slug} lesson={l} />
          ))}
        </div>
      ) : (
        <div className="empty-panel">
          <span className="empty-icon">
            <Bookmark size={26} />
          </span>
          <h2>Your reading list is empty</h2>
          <p>Use the bookmark on any topic to keep it here.</p>
          <Link href="/#library" className="btn btn-primary">
            Browse the library <ArrowRight size={15} />
          </Link>
        </div>
      )}
    </div>
  );
}

export function FurtherReading({
  blogs,
  posts,
}: {
  blogs: number;
  posts: number;
}) {
  return (
    <section className="shell further-reading">
      <div className="section-head">
        <div className="heading-with-count">
          <span className="section-mark">
            <BookOpen size={20} />
          </span>
          <h2>Further reading</h2>
        </div>
        <Link href="/sources" className="quiet-link">
          All sources <ArrowRight size={15} />
        </Link>
      </div>
      <div className="reference-grid">
        <Link href="/engineering-blogs" className="reference-link">
          <div>
            <span className="eyebrow">Directory</span>
            <h3>Engineering blogs</h3>
            <p>{blogs} company, author, and technology blogs.</p>
          </div>
          <ArrowUpRight size={21} />
        </Link>
        <Link href="/archive" className="reference-link">
          <div>
            <span className="eyebrow">Archive</span>
            <h3>Sam Rose’s field notes</h3>
            <p>{posts} earlier essays on engineering and life.</p>
          </div>
          <ArrowUpRight size={21} />
        </Link>
      </div>
    </section>
  );
}
