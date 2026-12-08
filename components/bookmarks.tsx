"use client";

import { useSyncExternalStore } from "react";
import { Bookmark, Check } from "lucide-react";

const key = "systems-atlas:reading-list";
const changed = "systems-atlas:reading-list-changed";
let cached = "";
let memoryOnly = false;

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(changed, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(changed, notify);
  };
}

function snapshot() {
  if (memoryOnly) return cached;
  try {
    return window.localStorage.getItem(key) || "";
  } catch {
    return cached;
  }
}

function decode(value: string): string[] {
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((s): s is string => typeof s === "string")
      : [];
  } catch {
    return [];
  }
}

export function useBookmarks() {
  return decode(useSyncExternalStore(subscribe, snapshot, () => ""));
}

export function BookmarkButton({
  slug,
  title,
  full = false,
}: {
  slug: string;
  title: string;
  full?: boolean;
}) {
  const saved = useBookmarks().includes(slug);
  function toggle() {
    const current = decode(snapshot());
    const next = current.includes(slug)
      ? current.filter((value) => value !== slug)
      : [...current, slug];
    cached = JSON.stringify(next);
    try {
      window.localStorage.setItem(key, cached);
    } catch {
      memoryOnly = true;
    }
    window.dispatchEvent(new Event(changed));
  }
  const label = saved
    ? "Remove " + title + " from reading list"
    : "Save " + title + " to reading list";
  return (
    <button
      className={`bookmark ${full ? "bookmark-full" : ""} ${saved ? "is-saved" : ""}`}
      aria-label={label}
      title={label}
      aria-pressed={saved}
      onClick={toggle}
    >
      {saved && full ? (
        <Check size={15} />
      ) : (
        <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
      )}
      {full && (saved ? "Saved to reading list" : "Save lesson")}
    </button>
  );
}
