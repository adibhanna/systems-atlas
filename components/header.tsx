"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Cpu,
  Files,
  Home,
  Library,
  List,
  Menu,
  Network,
  DraftingCompass,
  BrainCircuit,
  Bot,
  Shapes,
  Newspaper,
  ShieldCheck,
  X,
  BookOpen,
  BookOpenText,
  Bookmark,
  CornerDownLeft,
  FileText,
  LibraryBig,
  Search,
} from "lucide-react";
import { BrandMark } from "./diagrams";
import { useBookmarks } from "./bookmarks";
import { tracks, type SearchEntry, type Track } from "@/lib/types";

let loaded: Promise<SearchEntry[]> | undefined;
function loadIndex() {
  loaded ??= fetch("/search-index")
    .then(async (response) => {
      if (!response.ok) throw new Error("Index unavailable");
      return (await response.json()) as SearchEntry[];
    })
    .catch((error) => {
      loaded = undefined;
      throw error;
    });
  return loaded;
}

function relevance(entry: SearchEntry, query: string, words: string[]) {
  const title = entry.title.toLowerCase();
  if (title === query) return 100;
  if (entry.aliases?.includes(query)) return 95;
  if (title.startsWith(query)) return 70;
  if (title.includes(query)) return 55;
  if (words.every((word) => title.includes(word))) return 40;
  const content = [title, entry.detail, entry.terms, ...(entry.aliases || [])]
    .join(" ")
    .toLowerCase();
  return words.every((word) => content.includes(word)) ? 10 : 0;
}

function SearchDialog({ dismiss: onDismiss }: { dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const resultLinks = useRef<(HTMLAnchorElement | null)[]>([]);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [entries, setEntries] = useState<SearchEntry[]>([]);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    input.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previous;
    };
  }, []);
  useEffect(() => {
    let live = true;
    loadIndex()
      .then((data) => {
        if (live) {
          setEntries(data);
          setFailed(false);
        }
      })
      .catch(() => {
        if (live) setFailed(true);
      });
    return () => {
      live = false;
    };
  }, [attempt]);
  const results = useMemo(() => {
    const q = query.toLocaleLowerCase().trim();
    if (!q)
      return entries
        .filter((e) => e.type === "Lesson" || e.type === "Collection")
        .slice(0, 7);
    const words = q.split(/\s+/);
    return entries
      .map((entry, index) => ({
        entry,
        index,
        score: relevance(entry, q, words),
      }))
      .filter((x) => x.score)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .slice(0, 35)
      .map((x) => x.entry);
  }, [entries, query]);
  function dismiss() {
    dialog.current?.close();
    onDismiss();
  }
  function move(event: KeyboardEvent<HTMLDialogElement>) {
    if (
      event.key === "Escape" ||
      ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k")
    ) {
      event.preventDefault();
      event.stopPropagation();
      dismiss();
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!results.length) return;
      const next =
        (active + (event.key === "ArrowDown" ? 1 : -1) + results.length) %
        results.length;
      setActive(next);
      resultLinks.current[next]?.scrollIntoView({ block: "nearest" });
      input.current?.focus({ preventScroll: true });
    } else if (
      event.key === "Enter" &&
      event.target === input.current &&
      results[active]
    ) {
      event.preventDefault();
      resultLinks.current[active]?.click();
    }
  }
  return (
    <dialog
      className="search-dialog"
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onKeyDown={move}
      aria-labelledby="search-title"
      onClick={(event) => {
        if (event.target === dialog.current) dismiss();
      }}
    >
      <div className="search-surface">
        <h2 className="sr-only" id="search-title">
          Search Systems Atlas
        </h2>
        <div className="search-line">
          <Search size={22} />
          <input
            ref={input}
            type="search"
            aria-label="Search lessons, terms, sections, and blogs"
            placeholder="Search lessons, terms, sections, and blogs…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
          />
          <button
            onClick={dismiss}
            className="keycap"
            aria-label="Close search"
          >
            Esc
          </button>
        </div>
        <div className="result-label mono">
          {query ? "Search results" : "Explore the atlas"}
        </div>
        <div className="search-results">
          {failed ? (
            <div className="empty-small">
              The search index could not load.{" "}
              <button
                className="text-link"
                onClick={() => setAttempt((n) => n + 1)}
              >
                Try again
              </button>
            </div>
          ) : !entries.length ? (
            <p className="empty-small" role="status">
              Loading the index…
            </p>
          ) : !results.length ? (
            <p className="empty-small" role="status">
              No matches for “{query}”. Try a pattern, chapter, or author.
            </p>
          ) : (
            results.map((entry, i) => (
              <a
                key={entry.href + entry.title}
                href={entry.href}
                ref={(el) => {
                  resultLinks.current[i] = el;
                }}
                className={"search-result " + (i === active ? "selected" : "")}
                onMouseMove={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={dismiss}
              >
                <span className="result-icon">
                  {entry.type === "Lesson" ? (
                    <BookOpen size={17} />
                  ) : entry.type === "Collection" ? (
                    <LibraryBig size={17} />
                  ) : entry.type === "Diagram" ? (
                    <Network size={17} />
                  ) : (
                    <FileText size={16} />
                  )}
                </span>
                <span className="result-copy">
                  <strong>{entry.title}</strong>
                  <small>{entry.detail}</small>
                </span>
                <span className="result-type mono">{entry.type}</span>
              </a>
            ))
          )}
        </div>
        <div className="search-help">
          <span>
            <ArrowUp size={12} />
            <ArrowDown size={12} /> Navigate
          </span>
          <span>
            <CornerDownLeft size={12} /> Open
          </span>
        </div>
      </div>
    </dialog>
  );
}

type CurrentLesson = { slug: string; title: string; track: Track };
const collectionIcons = {
  patterns: Network,
  reliability: ShieldCheck,
  fundamentals: Cpu,
  "system-design": DraftingCompass,
  "ai-engineering": BrainCircuit,
  "design-patterns": Shapes,
};
const trackNames = Object.keys(tracks) as Track[];

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Systems Atlas home">
      <BrandMark />
      <span>Systems Atlas</span>
    </Link>
  );
}

function HandbookNavigation({
  pathname,
  currentTrack,
  savedCount,
  close,
}: {
  pathname: string;
  currentTrack?: Track;
  savedCount: number;
  close?: () => void;
}) {
  const main = [
    { href: "/", label: "Overview", icon: Home },
    { href: "/topics", label: "Lesson index", icon: List },
    { href: "/saved", label: "Reading list", icon: Bookmark },
  ];
  const reference = [
    { href: "/glossary", label: "Glossary", icon: BookOpenText },
    { href: "/archive", label: "Essay archive", icon: Files },
    { href: "/engineering-blogs", label: "Engineering blogs", icon: Newspaper },
    { href: "/sources", label: "Sources & credits", icon: Library },
  ];
  function navLink(item: (typeof main)[number]) {
    const active = pathname === item.href;
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={"side-link" + (active ? " active" : "")}
        onClick={close}
      >
        <item.icon size={17} aria-hidden="true" />
        <span>{item.label}</span>
        {item.href === "/saved" && savedCount > 0 && (
          <small className="side-count">{savedCount}</small>
        )}
      </Link>
    );
  }
  return (
    <nav aria-label="Handbook navigation" className="side-nav">
      <div className="nav-group">
        <p>Handbook</p>
        {main.map(navLink)}
      </div>
      <div className="nav-group">
        <p>Collections</p>
        {trackNames.map((id) => {
          const Icon = collectionIcons[id];
          const active = currentTrack === id;
          return (
            <Fragment key={id}>
              <Link
                className={
                  "side-link track-side " + id + (active ? " active" : "")
                }
                href={"/collections/" + id}
                aria-current={
                  pathname === "/collections/" + id ? "page" : undefined
                }
                onClick={close}
              >
                <Icon size={17} aria-hidden="true" />
                <span>{tracks[id].short}</span>
              </Link>
              {id === "ai-engineering" && (
                <Link
                  className="side-link track-side agent-path"
                  onClick={close}
                  href="/collections/ai-engineering#agentic-system-design"
                >
                  <Bot size={17} aria-hidden="true" />
                  <span>Agentic System Design</span>
                </Link>
              )}
            </Fragment>
          );
        })}
      </div>
      <div className="nav-group">
        <p>Reference</p>
        {reference.map(navLink)}
      </div>
    </nav>
  );
}

function MobileMenu({
  close: onClose,
  pathname,
  currentTrack,
  savedCount,
}: {
  close: () => void;
  pathname: string;
  currentTrack?: Track;
  savedCount: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useCallback(() => {
    dialog.current?.close();
    onClose();
  }, [onClose]);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const size = window.matchMedia("(min-width: 1000px)");
    const onResize = () => {
      if (size.matches) close();
    };
    size.addEventListener("change", onResize);
    return () => {
      element?.close();
      document.body.style.overflow = original;
      size.removeEventListener("change", onResize);
    };
  }, [close]);
  return (
    <dialog
      className="mobile-menu"
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      aria-label="Handbook menu"
    >
      <div className="mobile-menu-content">
        <div className="mobile-menu-head">
          <span className="brand">
            <BrandMark />
            <span>Systems Atlas</span>
          </span>
          <button
            aria-label="Close menu"
            className="icon-button"
            onClick={close}
            autoFocus
          >
            <X size={20} />
          </button>
        </div>
        <HandbookNavigation
          {...{ pathname, currentTrack, savedCount, close }}
        />
      </div>
    </dialog>
  );
}

export function Header({ lessons }: { lessons: CurrentLesson[] }) {
  const pathname = usePathname();
  const saved = useBookmarks();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const current = pathname.startsWith("/learn/")
    ? lessons.find((l) => l.slug === pathname.split("/")[2])
    : undefined;
  const collectionId = pathname.startsWith("/collections/")
    ? pathname.split("/")[2]
    : undefined;
  const currentTrack =
    current?.track ??
    (collectionId && Object.hasOwn(tracks, collectionId)
      ? (collectionId as Track)
      : undefined);
  const names: Record<string, string> = {
    "/": "Overview",
    "/topics": "Lesson index",
    "/glossary": "Glossary",
    "/sources": "Sources & credits",
    "/saved": "Reading list",
    "/archive": "Essay archive",
    "/engineering-blogs": "Engineering blogs",
  };
  const isExample = current && pathname.endsWith("/example");
  const isPrimer = pathname === "/collections/system-design/fundamentals";
  const title = isExample
    ? "Worked example"
    : isPrimer
      ? "Anatomy of a system"
      : (current?.title ??
        (currentTrack
          ? tracks[currentTrack].name
          : (names[pathname] ?? "Page")));
  useEffect(() => {
    const handle = (event: globalThis.KeyboardEvent) => {
      const typing =
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        (event.target instanceof HTMLElement && event.target.isContentEditable);
      if (
        ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") ||
        (event.key === "/" && !event.ctrlKey && !event.metaKey && !typing)
      ) {
        event.preventDefault();
        setMenu(false);
        setOpen((prev) => (event.metaKey || event.ctrlKey ? !prev : true));
      }
    };
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  }, []);
  function dismiss() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }
  const closeMenu = useCallback(() => {
    setMenu(false);
    menuButton.current?.focus({ preventScroll: true });
  }, []);
  return (
    <>
      <aside className="sidebar" aria-label="Handbook sidebar">
        <div className="sidebar-brand">
          <Brand />
        </div>
        <HandbookNavigation
          pathname={pathname}
          currentTrack={currentTrack}
          savedCount={saved.length}
        />
      </aside>
      <header className="topbar">
        <div className="topbar-inner shell">
          <div className="mobile-brand">
            <Brand />
          </div>
          <nav className="utility-crumb" aria-label="Breadcrumb">
            <Link href="/">Handbook</Link>
            <ChevronRight size={13} aria-hidden="true" />
            {(current || isPrimer) && currentTrack && (
              <>
                <Link href={"/collections/" + currentTrack}>
                  {tracks[currentTrack].name}
                </Link>
                <ChevronRight size={13} aria-hidden="true" />
              </>
            )}
            {isExample && (
              <>
                <Link href={"/learn/" + current.slug}>{current.title}</Link>
                <ChevronRight size={13} aria-hidden="true" />
              </>
            )}
            <span aria-current="page">{title}</span>
          </nav>
          <div className="utility-actions">
            <button
              ref={trigger}
              className="search-trigger"
              onClick={() => setOpen(true)}
              aria-label="Search the atlas"
            >
              <Search size={16} />
              <span>Search the atlas</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="menu-trigger icon-button"
              ref={menuButton}
              onClick={() => setMenu(true)}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>
      {open && <SearchDialog dismiss={dismiss} />}
      {menu && (
        <MobileMenu
          close={closeMenu}
          pathname={pathname}
          currentTrack={currentTrack}
          savedCount={saved.length}
        />
      )}
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link href="/" className="brand footer-brand">
          <BrandMark />
          <span>Systems Atlas</span>
        </Link>
        <Link href="/sources" className="footer-link">
          Sources & credits <ArrowUpRight size={15} />
        </Link>
      </div>
    </footer>
  );
}
