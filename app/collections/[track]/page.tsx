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
import {
  caseStudies,
  designPosition,
  exampleHref,
  fundamentalLessons,
  getFoundation,
  primer,
} from "@/lib/design-curriculum";
import { BookmarkButton } from "@/components/bookmarks";
import { experimentTitles, isExperiment } from "@/lib/experiments";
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

function SyllabusGroup({
  part,
  index,
  design,
}: {
  part: ReturnType<typeof collectionParts>[number];
  index: number;
  design: boolean;
}) {
  const Heading = design ? "h3" : "h2";
  return (
    <section
      className="syllabus-part"
      id={part.anchor ?? "part-" + (index + 1)}
    >
      <div className="syllabus-heading">
        {!design && <div className="eyebrow">Part {index + 1}</div>}
        <Heading>{part.title}</Heading>
        <p>{part.introduction}</p>
        {part.anchor &&
          part.lessons.map(({ slug }) =>
            isExperiment(slug) ? (
              <Link
                className="stage-start"
                key={slug}
                href={"/learn/" + slug + "#experiment"}
              >
                Try it · {experimentTitles[slug]} <ArrowRight size={14} />
              </Link>
            ) : null,
          )}
      </div>
      <div className="chapter-links">
        {part.lessons.map((l) => (
          <div key={l.slug} className="chapter-line">
            <Link href={"/learn/" + l.slug}>
              <span className="chapter-count">
                {String(
                  (design && designPosition(l.slug, false)?.current.position) ||
                    l.order,
                ).padStart(2, "0")}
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
  );
}

export default async function CollectionPage({ params }: Props) {
  const { track } = await params;
  if (!isTrack(track)) notFound();
  const collection = collections[track];
  const design = track === "system-design";
  const parts = collectionParts(track, topicCards).map((part, index) => ({
    part,
    index,
  }));
  const cover = (
    <div className="collection-page-plate">
      <Image
        src={collectionPlate(track)}
        alt=""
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
            href={design ? primer.href : "/learn/" + collection.firstLesson}
            className="btn btn-primary"
          >
            <BookOpen size={16} />{" "}
            {design ? "Start with fundamentals" : "Start this collection"}{" "}
            <ArrowRight size={15} />
          </Link>
        </div>
        {design ? (
          <Link className="primer-feature" href={primer.href}>
            {cover}
            <span>
              {primer.title}
              <ArrowRight size={15} />
            </span>
          </Link>
        ) : (
          cover
        )}
      </header>
      {design ? (
        <>
          <nav className="course-stages" aria-label="System Design syllabus">
            <a href="#fundamentals">
              <span>01</span> Fundamentals
            </a>
            <ArrowRight size={16} aria-hidden="true" />
            <a href="#applications">
              <span>02</span> Use cases &amp; examples
            </a>
          </nav>
          <section
            className="course-stage"
            id="fundamentals"
            aria-labelledby="fundamentals-heading"
          >
            <header className="stage-heading">
              <div className="eyebrow">
                Stage 01 · {fundamentalLessons.length} lessons
              </div>
              <h2 id="fundamentals-heading">Fundamentals</h2>
              <p>
                Start by following a single request. Then learn how to specify a
                promise, choose where state lives, move work between components,
                and measure whether the system keeps its promise.
              </p>
              <Link className="stage-start" href={primer.href}>
                {primer.title} <ArrowRight size={15} />
              </Link>
            </header>
            {parts
              .filter(({ part }) => getFoundation(part.lessons[0].slug))
              .map((group) => (
                <SyllabusGroup key={group.index} {...group} design />
              ))}
          </section>
          <section
            className="course-stage"
            id="applications"
            aria-labelledby="applications-heading"
          >
            <header className="stage-heading">
              <div className="eyebrow">
                Stage 02 · {fundamentalLessons.length} worked examples ·{" "}
                {caseStudies.length} case studies
              </div>
              <h2 id="applications-heading">Use cases &amp; examples</h2>
              <p>
                Apply one principle at a time in the worked examples. Then
                combine several decisions in a complete service, from the first
                request through failure and recovery.
              </p>
              <a className="stage-start" href="#worked-examples">
                Worked examples <ArrowRight size={15} />
              </a>
              <a className="stage-start" href="#case-studies">
                Case studies <ArrowRight size={15} />
              </a>
            </header>
            <section className="worked-catalog" id="worked-examples">
              <h3>Worked examples</h3>
              <ol className="worked-index">
                {fundamentalLessons.map((lesson) => (
                  <li key={lesson.slug}>
                    <Link href={exampleHref(lesson.slug)}>
                      <span className="chapter-count">
                        {String(lesson.order).padStart(2, "0")}
                      </span>
                      <span>
                        <strong>{lesson.scenario}</strong>
                        <small>{lesson.title}</small>
                      </span>
                      <ChevronRight size={15} />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
            <div className="cases-intro" id="case-studies">
              <div>
                <h3>End-to-end case studies</h3>
                <p>
                  Follow an entire service through its API, storage layout,
                  capacity estimate, and recovery plan. Each diagram traces both
                  normal operation and a second execution path.
                </p>
              </div>
              <Link
                className="architecture-feature"
                href="/learn/design-chat#architecture"
              >
                <div className="collection-page-plate">
                  <Image
                    src="/plates/system-design.svg"
                    alt=""
                    fill
                    sizes="(max-width: 690px) 80vw, 28vw"
                  />
                </div>
                <span>
                  Trace a chat message <ArrowRight size={14} />
                </span>
              </Link>
            </div>
            {parts
              .filter(({ part }) => !getFoundation(part.lessons[0].slug))
              .map((group) => (
                <SyllabusGroup key={group.index} {...group} design />
              ))}
          </section>
        </>
      ) : (
        <div className="syllabus">
          {collection.parts.some((p) => p.anchor) && (
            <nav
              className="syllabus-jumps"
              aria-label={collection.title + " syllabus"}
            >
              {collection.parts.map((part, index) => (
                <a key={part.anchor} href={"#" + part.anchor}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {part.title}
                </a>
              ))}
            </nav>
          )}
          {parts.map((group) => (
            <SyllabusGroup key={group.index} {...group} design={false} />
          ))}
        </div>
      )}
    </article>
  );
}
