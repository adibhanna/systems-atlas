"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Rss,
  Search,
  X,
} from "lucide-react";

type Blog = {
  name: string;
  url: string;
  group: string;
  letter: string;
  feed?: string;
};
type Post = {
  title: string;
  url: string;
  date: string;
  note: string;
  theme: string;
  study?: string;
  trace?: string[];
  parts: { title: string; url: string }[];
};
function normalize(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}
function SearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (s: string) => void;
  placeholder: string;
}) {
  return (
    <div className="inline-search">
      <Search size={16} />
      <input
        type="search"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button aria-label="Clear search" onClick={() => onChange("")}>
          <X size={14} />
        </button>
      )}
    </div>
  );
}
function LoadRow({
  count,
  total,
  more,
  unit,
}: {
  count: number;
  total: number;
  more: () => void;
  unit: string;
}) {
  return (
    <div className="load-row">
      <span className="mono">
        {Math.min(count, total)} of {total} {unit}
      </span>
      {count < total && (
        <button className="btn btn-secondary" onClick={more}>
          Show more {unit}
          <ArrowDown size={14} />
        </button>
      )}
    </div>
  );
}
function NoResults({ clear }: { clear: () => void }) {
  return (
    <div className="empty-panel">
      <h2>No matching entries</h2>
      <p>Try a shorter search or clear your filters.</p>
      <button className="btn btn-secondary" onClick={clear}>
        Clear filters
      </button>
    </div>
  );
}

export function BlogDirectory({
  entries,
  initialQuery,
}: {
  entries: Blog[];
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery),
    [group, setGroup] = useState("All"),
    [letter, setLetter] = useState("All"),
    [limit, setLimit] = useState(48);
  const letters = useMemo(
    () =>
      Array.from(
        new Set(
          entries
            .filter((e) => group === "All" || e.group === group)
            .map((e) => e.letter),
        ),
      ).sort(),
    [entries, group],
  );
  const list = useMemo(() => {
    const q = normalize(query);
    return entries.filter(
      (e) =>
        (group === "All" || e.group === group) &&
        (letter === "All" || e.letter === letter) &&
        normalize(e.name + " " + e.url + " " + e.group).includes(q),
    );
  }, [entries, query, group, letter]);
  function clear() {
    setQuery("");
    setGroup("All");
    setLetter("All");
    setLimit(48);
  }
  return (
    <div className="collection-browser">
      <div className="collection-bar">
        <div className="segment-tabs" aria-label="Blog categories">
          {["All", "Companies", "Authors & groups", "Technologies"].map((s) => (
            <button
              className={s === group ? "active" : ""}
              aria-pressed={s === group}
              key={s}
              onClick={() => {
                setGroup(s);
                setLetter("All");
                setLimit(48);
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <SearchField
          value={query}
          onChange={(v) => {
            setQuery(v);
            setLimit(48);
          }}
          placeholder="Find a blog or author"
        />
      </div>
      <div className="alphabet" aria-label="Filter by initial">
        {["All", ...letters].map((s) => (
          <button
            aria-pressed={s === letter}
            className={s === letter ? "active" : ""}
            key={s}
            onClick={() => {
              setLetter(s);
              setLimit(48);
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <p className="result-count mono" role="status">
        {list.length} {list.length === 1 ? "blog" : "blogs"}
      </p>
      {list.length ? (
        <>
          <div className="blog-grid">
            {list.slice(0, limit).map((b, i) => (
              <div className="blog-entry" key={b.name + b.url + i}>
                <a
                  className="blog-site"
                  href={b.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="blog-initial">
                    {b.name
                      .replace(/^[^\p{L}\d]+/u, "")
                      .slice(0, 1)
                      .toUpperCase()}
                  </span>
                  <span>
                    <strong>{b.name}</strong>
                    <small>
                      {new URL(b.url).hostname} · {b.group}
                    </small>
                  </span>
                  <ArrowUpRight size={14} />
                </a>
                {b.feed && (
                  <a
                    className="feed-link"
                    href={b.feed}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={"RSS feed for " + b.name}
                    title={"RSS feed for " + b.name}
                  >
                    <Rss size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
          <LoadRow
            count={limit}
            total={list.length}
            more={() => setLimit((n) => n + 48)}
            unit="blogs"
          />
        </>
      ) : (
        <NoResults clear={clear} />
      )}
    </div>
  );
}

export function EssayArchive({
  entries,
  initialQuery,
}: {
  entries: Post[];
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery),
    [theme, setTheme] = useState("All subjects"),
    [limit, setLimit] = useState(18);
  const themes = useMemo(
    () => Array.from(new Set(entries.map((e) => e.theme))).sort(),
    [entries],
  );
  const q = normalize(query);
  const matches = entries.filter(
    (e) =>
      (theme === "All subjects" || e.theme === theme) &&
      normalize(
        [
          e.title,
          e.note,
          e.theme,
          e.study,
          e.date.slice(0, 4),
          ...e.parts.map((p) => p.title),
        ].join(" "),
      ).includes(q),
  );
  return (
    <div className="collection-browser">
      <div className="collection-bar">
        <SearchField
          value={query}
          onChange={(v) => {
            setQuery(v);
            setLimit(18);
          }}
          placeholder="Search essays and subjects"
        />
        <label className="select-field">
          Subject{" "}
          <select
            value={theme}
            onChange={(e) => {
              setTheme(e.target.value);
              setLimit(18);
            }}
          >
            {["All subjects", ...themes].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="result-count mono" role="status">
        {matches.length} {matches.length === 1 ? "essay" : "essays"}
      </p>
      {matches.length ? (
        <>
          <div className="archive-list">
            {matches.slice(0, limit).map((post) => (
              <article key={post.url} className="archive-entry">
                <time dateTime={post.date}>{post.date}</time>
                <div>
                  <span className="eyebrow">{post.theme}</span>
                  <h2>
                    <a target="_blank" href={post.url} rel="noreferrer">
                      {post.title} <ArrowUpRight size={15} />
                    </a>
                  </h2>
                  <p>{post.note}</p>
                  {(post.study || post.parts.length > 0) && (
                    <details className="archive-notes">
                      <summary>
                        <ChevronRight size={13} />
                        {post.study ? "Study notes" : "Essay contents"}
                      </summary>
                      {post.trace && (
                        <div className="archive-trace">
                          {post.trace.map((label, i) => (
                            <span key={label}>
                              {i > 0 && <ArrowRight size={12} />}
                              <b>{label}</b>
                            </span>
                          ))}
                        </div>
                      )}
                      {post.study && <p>{post.study}</p>}
                      {post.parts.length > 0 && (
                        <div className="archive-parts">
                          <small>In the original essay</small>
                          <div>
                            {post.parts.map((part, i) => (
                              <a
                                href={part.url}
                                key={part.url + i}
                                target="_blank"
                                rel="noreferrer"
                              >
                                {part.title} <ArrowUpRight size={10} />
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </details>
                  )}
                </div>
              </article>
            ))}
          </div>
          <LoadRow
            count={limit}
            total={matches.length}
            more={() => setLimit((n) => n + 18)}
            unit="essays"
          />
        </>
      ) : (
        <NoResults
          clear={() => {
            setQuery("");
            setTheme("All subjects");
            setLimit(18);
          }}
        />
      )}
    </div>
  );
}

type GlossaryEntry = {
  name: string;
  id: string;
  definition: string;
  lesson: string;
  title: string;
};

export function GlossaryList({
  entries,
  initialQuery,
}: {
  entries: GlossaryEntry[];
  initialQuery: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const q = normalize(query);
  const list = entries.filter((e) =>
    normalize(e.name + " " + e.definition).includes(q),
  );
  return (
    <div className="glossary-list">
      <div className="collection-bar">
        <SearchField
          value={query}
          onChange={setQuery}
          placeholder="Find a term or definition"
        />
        <span className="glossary-count" role="status">
          {list.length} {list.length === 1 ? "term" : "terms"}
        </span>
      </div>
      {list.length ? (
        <dl>
          {list.map((e) => (
            <div className="glossary-entry" key={e.name} id={e.id}>
              <dt>{e.name}</dt>
              <dd>
                <p>{e.definition}</p>
                <Link href={"/learn/" + e.lesson} className="small-source">
                  {e.title} <ArrowRight size={13} />
                </Link>
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <NoResults clear={() => setQuery("")} />
      )}
    </div>
  );
}
