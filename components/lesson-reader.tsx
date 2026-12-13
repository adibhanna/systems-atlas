import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BookOpenText,
  ChevronDown,
  ExternalLink,
  Lightbulb,
  List,
  MessageCircleQuestion,
} from "lucide-react";
import { getLesson, orderedLessons, sources, vocabulary } from "@/lib/catalog";
import { courseLocation, projectStep } from "@/lib/course-paths";
import projects from "@/data/course-projects.json";
import {
  ChapterBrief,
  ChapterCheck,
  CourseFooter,
  ProjectTask,
} from "@/components/course-project";
import { tracks, type Lesson } from "@/lib/types";
import {
  designCollection,
  designPosition,
  exampleHref,
  getFoundation,
} from "@/lib/design-curriculum";
import { ConceptFigure } from "@/components/concept-model";
import { LegacyExampleLinks } from "@/components/legacy-example-links";
import { isExperiment } from "@/lib/experiments";
import { BookmarkButton } from "@/components/bookmarks";
import { LessonScene, lessonFrames } from "@/components/scenes";
import { ReplicationPlate } from "@/components/replication-plate";
import { Lab } from "@/components/labs";
import { DesignTopologyFigure } from "@/components/design-topology";
import { designTopologies } from "@/lib/design-topologies";
import {
  Prediction,
  SourceOutline,
  Walkthrough,
} from "@/components/walkthrough";
import variations from "@/data/variations.json";
import traces from "@/data/traces.json";
import furtherReading from "@/data/further-reading.json";
import "@/app/architecture.css";

export function LessonReader({
  lesson,
  example = false,
}: {
  lesson: Lesson;
  example?: boolean;
}) {
  const { slug, track, sections, guide, designBrief } = lesson;
  const design = track === "system-design";
  const technical =
    design ||
    track === "ai-engineering" ||
    track === "agentic-system-design" ||
    track === "design-patterns";
  const readingKey = example ? slug + "/example" : slug;
  const path = courseLocation(track, readingKey);
  const { next, part } = path;
  const course = design ? designPosition(slug, example) : undefined;
  const foundation = !example && design ? getFoundation(slug) : undefined;
  const title = example ? lesson.scenario : lesson.title;
  const architecture = !foundation ? designTopologies[slug] : undefined;
  const source = sources[track];
  const reference = furtherReading[slug as keyof typeof furtherReading];
  const experiment = isExperiment(slug);
  const related = lesson.related
    ? lesson.related.map((slug) => getLesson(slug)!)
    : orderedLessons
        .filter((l) => l.track === track && l.slug !== slug)
        .sort(
          (a, b) =>
            Number(b.illustration === lesson.illustration) -
            Number(a.illustration === lesson.illustration),
        )
        .slice(0, 3);
  const outlineTitle =
    track === "reliability" ? "Inside the chapter" : "Explore the concepts";
  const pageLinks = [
    ...(architecture ? [["architecture", "Architecture diagrams"]] : []),
    ["idea", "The idea in brief"],
    ["mechanics", "A closer look"],
    ...(foundation?.detail
      ? [["building-blocks", foundation.detail.heading]]
      : []),
    ...(designBrief ? [["design-brief", "Architecture brief"]] : []),
    ...(!foundation
      ? [
          ["example", "Worked example"],
          ["prediction", "Change one condition"],
        ]
      : []),
    ...(experiment && !foundation ? [["experiment", "Try it yourself"]] : []),
    ["course-project", "Course project"],
    ["tradeoffs", "What to watch for"],
    ["checkpoint", "Check your understanding"],
    ...(sections.length && !foundation ? [["outline", outlineTitle]] : []),
    ["original", technical ? "Technical reference" : "Original reading"],
  ];
  const outlineLinks = pageLinks.map(([id, label]) => (
    <a key={id} href={"#" + id}>
      {label}
    </a>
  ));
  return (
    <article className={"shell subpage lesson-page " + track}>
      <header className={"lesson-intro" + (design ? " design-intro" : "")}>
        <div className="reader-head-copy">
          <div className="reader-label">
            <Link href={"/collections/" + track}>{tracks[track].name}</Link>
            <span>/</span>
            {!design && (
              <>
                <Link
                  href={
                    "/collections/" +
                    track +
                    "#" +
                    (part.anchor ?? "part-" + (path.current.part + 1))
                  }
                >
                  {part.title}
                </Link>
                <span>/</span>
              </>
            )}
            {course ? (
              <>
                <Link
                  href={
                    designCollection +
                    (foundation ? "#fundamentals" : "#applications")
                  }
                >
                  {foundation ? "Fundamentals" : "Use cases & examples"}
                </Link>
                <span>/</span>
                {course.current.kind} {course.current.position} of{" "}
                {course.current.count}
              </>
            ) : (
              <>
                Lesson {String(path.position).padStart(2, "0")} of {path.total}
              </>
            )}
          </div>
          <h1>{title}</h1>
          <p>{example ? lesson.idea : lesson.summary}</p>
          <div className="lesson-meta">
            <span>
              <BookOpen size={15} />
              {source.author}
            </span>
            <span aria-hidden="true">·</span>
            <BookmarkButton slug={readingKey} title={title} full />
          </div>
        </div>
        {design ? null : slug === "leader-and-followers" ? (
          <ReplicationPlate />
        ) : (
          <a
            className="reader-plate scene-preview"
            href="#example"
            aria-label={"View worked example, " + lesson.scenario}
          >
            <LessonScene lesson={lesson} step={1} preview />
            <span>
              View worked example <ArrowRight size={12} />
            </span>
          </a>
        )}
      </header>
      <ChapterBrief
        key={readingKey}
        track={track}
        path={path}
        example={example}
      />
      {foundation && (
        <LegacyExampleLinks
          slug={slug}
          href={exampleHref(slug)}
          sections={sections}
          hasExperiment={experiment}
        />
      )}
      <details className="mobile-contents">
        <summary>
          <List size={16} /> On this page <ChevronDown size={14} />
        </summary>
        <nav className="page-nav" aria-label="Lesson sections">
          {outlineLinks}
        </nav>
      </details>
      {architecture && (
        <DesignTopologyFigure key={slug} graph={architecture} slug={slug} />
      )}
      <div className="reading-layout">
        <div className="lesson-content">
          <section id="idea" className="reading-section idea-note">
            <div className="eyebrow">
              <BookOpen size={14} /> The idea in brief
            </div>
            <p>
              {foundation?.definition ??
                (example ? lesson.summary : lesson.idea)}
            </p>
          </section>
          <section id="mechanics" className="reading-section long-read">
            <h2>{foundation?.heading ?? guide.heading}</h2>
            {foundation ? (
              <>
                <p>{foundation.mechanism}</p>
                <ConceptFigure model={foundation.model} slug={slug} />
              </>
            ) : (
              guide.paragraphs.map((p) => <p key={p}>{p}</p>)
            )}
            <details className="term-notes">
              <summary>
                <BookOpenText size={15} />
                <strong>Key terms</strong>
                <span>{guide.terms.join(" · ")}</span>
                <ChevronDown size={14} />
              </summary>
              <dl>
                {guide.terms.map((name) => {
                  const term = vocabulary[name];
                  return (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{term.definition}</dd>
                    </div>
                  );
                })}
              </dl>
              <Link href="/glossary" className="small-source">
                Open the glossary <ArrowRight size={13} />
              </Link>
            </details>
          </section>
          {foundation?.detail && (
            <section id="building-blocks" className="reading-section long-read">
              <h2>{foundation.detail.heading}</h2>
              <p>{foundation.detail.body}</p>
              <a className="small-source" href={foundation.detail.source}>
                {foundation.detail.sourceTitle} <ExternalLink size={13} />
              </a>
            </section>
          )}
          {designBrief && (
            <section
              id="design-brief"
              className="reading-section architecture-brief"
            >
              <h2>Architecture brief</h2>
              <a href="#architecture" className="arch-brief-back">
                Explore the architecture diagrams <ArrowRight size={14} />
              </a>
              <dl>
                {(
                  [
                    ["requirements", "Requirements"],
                    ["api", "API contract"],
                    ["data", "Data model"],
                    ["path", "Request path"],
                    ["scale", "Capacity estimate"],
                    ["recovery", "Failure and recovery"],
                  ] as const
                ).map(([field, label]) => (
                  <div key={field}>
                    <dt>{label}</dt>
                    <dd>{designBrief[field]}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
          {!foundation && (
            <section id="example" className="reading-section">
              <Walkthrough
                key={slug}
                trace={traces[slug as keyof typeof traces]}
                steps={lesson.steps}
                execution={lesson.execution}
                scenario={lesson.scenario}
                track={track}
                frames={lessonFrames(lesson)}
              />
            </section>
          )}
          {!foundation && (
            <Prediction
              key={slug}
              variation={variations[slug as keyof typeof variations]}
            />
          )}
          {!foundation && experiment && <Lab slug={slug} />}
          <ProjectTask track={track} slug={readingKey} />
          <section id="tradeoffs" className="takeaway">
            <Lightbulb size={20} />
            <div>
              <h2>What to watch for</h2>
              <p>{foundation?.decision ?? lesson.tradeoff}</p>
            </div>
          </section>
          <section id="checkpoint" className="checkpoint reading-section">
            <div className="eyebrow">
              <MessageCircleQuestion size={15} /> Check your understanding
            </div>
            <h2>{foundation?.question ?? guide.question}</h2>
            <details className="reasoning">
              <summary>
                <span className="when-closed">Show the reasoning</span>
                <span className="when-open">Hide the reasoning</span>
                <ChevronDown size={15} />
              </summary>
              <p>{foundation?.answer ?? guide.answer}</p>
            </details>
          </section>
          {!foundation && sections.length > 0 && (
            <section id="outline" className="reading-section">
              <h2>{outlineTitle}</h2>
              <SourceOutline sections={sections} />
            </section>
          )}
          <section id="original" className="original-source">
            <div className="eyebrow">
              <BookOpen size={14} />{" "}
              {technical ? "Technical reference" : "Original reading"}
            </div>
            <h3>{lesson.sourceTitle}</h3>
            <p>
              {technical
                ? new URL(lesson.source).hostname
                : source.author + " · " + source.name}
            </p>
            <a
              href={lesson.source}
              target="_blank"
              rel="noreferrer"
              className="quiet-link"
            >
              {technical ? "Read the reference" : "Read the original"}{" "}
              <ExternalLink size={14} />
            </a>
            {reference && reference.url !== foundation?.detail?.source && (
              <div className="lesson-reference">
                <div className="eyebrow">Further reading</div>
                <a
                  href={reference.url}
                  target="_blank"
                  rel="noreferrer"
                  className="quiet-link"
                >
                  {reference.title} <ExternalLink size={14} />
                </a>
              </div>
            )}
          </section>
          {path.checkpoint && <ChapterCheck {...path.checkpoint} />}
          <CourseFooter
            track={track}
            slug={readingKey}
            previous={path.previous}
          />
          <Link
            href={next?.href ?? "/collections/" + track + "#final-project"}
            className="next-lesson"
          >
            <span>
              <small className="eyebrow">
                {next?.nextLabel ?? "Final project"}
              </small>
              <strong>{next ? next.title : projects[track].exam}</strong>
              {next && (
                <span className="next-task">
                  {projectStep(next.slug).title}
                </span>
              )}
            </span>
            <ArrowRight size={21} />
          </Link>
          {foundation && (
            <Link className="course-crosslink" href={exampleHref(slug)}>
              <span>Companion worked example</span>
              {lesson.scenario}
              <ArrowUpRight size={15} />
            </Link>
          )}
          {example && (
            <Link className="course-crosslink" href={"/learn/" + slug}>
              <span>Review the fundamental</span>
              {lesson.title}
              <ArrowUpRight size={15} />
            </Link>
          )}
        </div>
        <aside className="lesson-aside">
          <div className="aside-sticky">
            <div className="aside-label">
              <List size={15} /> On this page
            </div>
            <nav className="page-nav" aria-label="On this page">
              {outlineLinks}
            </nav>
            <div className="aside-label related-label">Related lessons</div>
            {related
              .filter((l) => !foundation || !l.designBrief)
              .map((l) => (
                <Link
                  className="related-link"
                  key={l.slug}
                  href={"/learn/" + l.slug}
                >
                  {l.title}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
          </div>
        </aside>
      </div>
    </article>
  );
}
