"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Check, Circle } from "lucide-react";
import type { Track } from "@/lib/types";

const channel = "atlas-progress-change";
const fallback = new Map<string, string>();
function subscribe(callback: () => void) {
  window.addEventListener(channel, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(channel, callback);
    window.removeEventListener("storage", callback);
  };
}
function read(key: string) {
  try {
    return fallback.get(key) ?? window.localStorage.getItem(key) ?? "";
  } catch {
    return fallback.get(key) ?? "";
  }
}
function useProgress(track: Track) {
  const key = "systems-atlas:completed:" + track;
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => "",
  );
  const completed = new Set(raw.split(" ").filter(Boolean));
  function toggle(slug: string) {
    const updated = new Set(read(key).split(" ").filter(Boolean));
    if (updated.has(slug)) updated.delete(slug);
    else updated.add(slug);
    const value = [...updated].join(" ");
    try {
      window.localStorage.setItem(key, value);
      fallback.delete(key);
    } catch {
      fallback.set(key, value);
    }
    window.dispatchEvent(new Event(channel));
  }
  return { completed, toggle, temporary: fallback.has(key) };
}

export function ReadingNumber({
  track,
  slug,
  number,
}: {
  track: Track;
  slug: string;
  number: number;
}) {
  const { completed } = useProgress(track);
  return (
    <span className="chapter-count">
      {completed.has(slug) ? (
        <Check
          size={14}
          role="img"
          aria-label={"Reading " + number + " completed"}
        />
      ) : (
        String(number).padStart(2, "0")
      )}
    </span>
  );
}

export function MarkComplete({ track, slug }: { track: Track; slug: string }) {
  const { completed, toggle, temporary } = useProgress(track);
  const done = completed.has(slug);
  return (
    <div className="mark-progress">
      <button
        type="button"
        title={done ? "Mark as incomplete" : undefined}
        aria-pressed={done}
        onClick={() => toggle(slug)}
      >
        {done ? <Check size={17} /> : <Circle size={16} />}
        {done
          ? "Completed"
          : slug === "final"
            ? "Mark project complete"
            : "Mark lesson complete"}
      </button>
      <span aria-live="polite">
        {temporary ? "Session only" : done ? "Saved in this browser" : ""}
      </span>
    </div>
  );
}

export function ResumeCourse({
  track,
  path,
}: {
  track: Track;
  path: { slug: string; href: string; title: string }[];
}) {
  const { completed, temporary } = useProgress(track);
  const first = path.find((l) => !completed.has(l.slug));
  const count = path.filter((l) => completed.has(l.slug)).length;
  const finished = completed.has("final");
  return (
    <div className="course-progress">
      <div>
        <strong>
          {!first && finished
            ? "Course complete"
            : count + " of " + path.length + " readings complete"}
        </strong>
        <span>{temporary ? "Session only" : "Saved in this browser"}</span>
      </div>
      <progress
        max={path.length}
        value={count}
        aria-label="Completed readings"
      />
      {count > 0 && first ? (
        <Link href={first.href}>
          Resume · {first.title}
          <ArrowRight size={14} />
        </Link>
      ) : (
        <a href="#final-project">
          {finished
            ? "Review final project"
            : count
              ? "Start final project"
              : "Preview final project"}{" "}
          <ArrowRight size={14} />
        </a>
      )}
    </div>
  );
}
