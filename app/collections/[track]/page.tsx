import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ChevronRight, Library } from "lucide-react";
import { collectionCounts, topicCards } from "@/lib/catalog";
import {
  collectionIds,
  collectionParts,
  collectionPlate,
  collections,
} from "@/lib/collections";
import { BookmarkButton } from "@/components/bookmarks";
import type { Track } from "@/lib/types";

type Props = { params: Promise<{ track: string }> };
function isTrack(id: string): id is Track {
  return collectionIds.includes(id as Track);
}
export const dynamicParams = false;
export function generateStaticParams() {
  return collectionIds.map((track) => ({ track }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track } = await params;
  return isTrack(track)
    ? {
        title: collections[track].title,
        description: collections[track].description,
      }
    : {};
}
export default async function CollectionPage({ params }: Props) {
  const { track } = await params;
  if (!isTrack(track)) notFound();
  const collection = collections[track];
  const parts = collectionParts(track, topicCards);
  const cover = (
    <div className="collection-page-plate">
      <Image
        src={collectionPlate(track)}
        alt={
          track === "system-design"
            ? "A room owner appends a chat message to history before a dispatcher pushes it to a phone."
            : ""
        }
        fill
        sizes="(max-width: 690px) 90vw, 36vw"
        preload
      />
    </div>
  );
  return (
    <article className={"collection-page shell subpage " + track}>
      <header className="collection-intro">
        <div>
          <div className="eyebrow">
            <Library size={14} /> Collection · {collectionCounts[track]} lessons
          </div>
          <h1>{collection.title}</h1>
          <p>{collection.introduction}</p>
          <Link
            href={"/learn/" + collection.firstLesson}
            className="btn btn-primary"
          >
            <BookOpen size={16} /> Start this collection{" "}
            <ArrowRight size={15} />
          </Link>
          {track === "system-design" && (
            <a className="design-cases-link" href="#part-6">
              Jump to case studies <ArrowRight size={15} />
            </a>
          )}
        </div>
        {track === "system-design" ? (
          <Link
            className="architecture-feature"
            href="/learn/design-chat#architecture"
          >
            {cover}
            <span>
              Trace a chat message <ArrowRight size={14} />
            </span>
          </Link>
        ) : (
          cover
        )}
      </header>
      {track === "system-design" && (
        <nav
          className="design-syllabus-nav"
          aria-label="System Design syllabus"
        >
          {parts.map((part, i) => (
            <a key={part.title} href={"#part-" + (i + 1)}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {part.title}
            </a>
          ))}
        </nav>
      )}
      <div className="syllabus">
        {parts.map((part, i) => (
          <section
            key={part.title}
            className="syllabus-part"
            id={"part-" + (i + 1)}
          >
            <div className="syllabus-heading">
              <div className="eyebrow">Part {i + 1}</div>
              <h2>{part.title}</h2>
              <p>{part.introduction}</p>
            </div>
            <div className="chapter-links">
              {part.lessons.map((l) => (
                <div key={l.slug} className="chapter-line">
                  <Link href={"/learn/" + l.slug}>
                    <span className="chapter-count">
                      {String(l.order).padStart(2, "0")}
                    </span>
                    <span>
                      <strong>{l.title}</strong>
                      <small>{l.summary}</small>
                    </span>
                    <ChevronRight size={16} />
                  </Link>
                  <BookmarkButton slug={l.slug} title={l.title} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
