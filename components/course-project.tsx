import Link from "next/link";
import {
  ArrowLeft,
  ChevronDown,
  NotebookPen,
  Flag,
  ArrowRight,
} from "lucide-react";
import projects from "@/data/course-projects.json";
import { collectionIds, collections } from "@/lib/collections";
import type { Track } from "@/lib/types";
import {
  coursePath,
  projectStep,
  type courseLocation,
} from "@/lib/course-paths";
import { MarkComplete, ResumeCourse } from "./course-progress";

export function CourseOverview({ track }: { track: Track }) {
  const project = projects[track];
  const path = coursePath(track).map(({ slug, href, title }) => ({
    slug,
    href,
    title,
  }));
  return (
    <section className="project-overview" aria-label="Course project">
      <div>
        <span className="eyebrow">
          <NotebookPen size={15} /> Course project
        </span>
        <h2>{project.title}</h2>
        <p>{project.goal}</p>
        <details>
          <summary>
            Before you start <ChevronDown size={14} />
          </summary>
          <p>
            {project.prep} Keep a notebook of your decisions. Each lesson
            includes a project task and a worked result. Check your reasoning at
            the end of each chapter.
          </p>
        </details>
      </div>
      <ResumeCourse track={track} path={path} />
    </section>
  );
}

export function ChapterBrief({
  track,
  path,
  example,
}: {
  track: Track;
  path: ReturnType<typeof courseLocation>;
  example: boolean;
}) {
  const { previous, current } = path;
  const project = projects[track];
  const opening = example
    ? "You have a first design for ticket sales. Test its assumptions against twenty-two smaller systems. For each example, predict how a change will affect the outcome before advancing the diagram. Then translate the result back to the venue and revise one part of your sketch. Keep the original and revised designs side by side for the case studies."
    : project.checks[current.part].opening;
  const start = example
    ? !previous?.slug.endsWith("/example")
    : previous?.part !== current.part;
  return (
    <details className="chapter-brief" open={start}>
      <summary>
        <NotebookPen size={15} />
        <span>
          {example ? "Worked examples" : "Chapter " + (current.part + 1)} ·{" "}
          {project.title}
        </span>
        <ChevronDown size={16} />
      </summary>
      <p>{opening}</p>
      <a href="#course-project">
        This lesson · {projectStep(current.slug).title}
        <ArrowRight size={14} />
      </a>
    </details>
  );
}

export function ProjectTask({ track, slug }: { track: Track; slug: string }) {
  const task = projectStep(slug);
  return (
    <section
      className="reading-section project-task long-read"
      id="course-project"
    >
      <Link
        className="eyebrow"
        href={"/collections/" + track + "#final-project"}
      >
        <NotebookPen size={15} />
        {projects[track].title}
      </Link>
      <h2>{task.title}</h2>
      <p>{task.prompt}</p>
      <pre>
        <code>{task.artifact}</code>
      </pre>
      {task.explanation.split("\n").map((p) => (
        <p key={p}>{p}</p>
      ))}
    </section>
  );
}

export function ChapterCheck({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <div className="chapter-check">
      <span className="eyebrow">
        <Flag size={14} />
        Chapter checkpoint
      </span>
      <p>{question}</p>
      <details>
        <summary>
          Compare your reasoning <ChevronDown size={15} />
        </summary>
        <p>{answer}</p>
      </details>
    </div>
  );
}

export function CourseFooter({
  track,
  slug,
  previous,
}: {
  track: Track;
  slug: string;
  previous?: { href: string; title: string };
}) {
  return (
    <div className="course-footer">
      {previous ? (
        <Link href={previous.href}>
          <ArrowLeft size={14} /> {previous.title}
        </Link>
      ) : (
        <Link
          href={
            track === "system-design"
              ? "/collections/system-design/fundamentals"
              : "/collections/" + track
          }
        >
          <ArrowLeft size={14} />{" "}
          {track === "system-design" ? "Illustrated primer" : "Course overview"}
        </Link>
      )}
      <MarkComplete track={track} slug={slug} />
    </div>
  );
}

export function FinalProject({ track }: { track: Track }) {
  const { exam, brief, solution, walkthrough } = projects[track];
  const nextTrack = collectionIds[collectionIds.indexOf(track) + 1];
  const readings = coursePath(track);
  const titles = new Map(readings.map((r) => [r.slug, r.title]));
  const last = readings.at(-1)!;
  return (
    <section id="final-project" className="final-project">
      <span className="eyebrow">
        <Flag size={15} />
        Final project
      </span>
      <h2>{exam}</h2>
      <p>{brief}</p>
      <ol>
        {solution.map((q) => (
          <li key={q.question}>{q.question}</li>
        ))}
      </ol>
      <details>
        <summary>
          Show the worked solution <ChevronDown size={16} />
        </summary>
        <section className="final-trace">
          <h3>{walkthrough.heading}</h3>
          <ol>
            {walkthrough.entries.map(({ event, result, reason, review }) => (
              <li key={event}>
                <div>
                  <strong>{event}</strong>
                  <code>{result}</code>
                </div>
                <div>
                  <p>{reason}</p>
                  <Link href={"/learn/" + review}>
                    Review · {titles.get(review)} <ArrowRight size={13} />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </section>
        {solution.map(({ question, answer }) => (
          <div key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </details>
      <div className="course-footer">
        <Link href={last.href}>
          <ArrowLeft size={15} />
          Last lesson · {last.title}
        </Link>
        <MarkComplete track={track} slug="final" />
      </div>
      <Link
        className="next-course"
        id={track === "ai-engineering" ? "agentic-system-design" : undefined}
        href={nextTrack ? "/collections/" + nextTrack : "/#collections"}
      >
        {nextTrack
          ? "Continue to " + collections[nextTrack].title
          : "Review all seven courses"}{" "}
        <ArrowRight size={15} />
      </Link>
    </section>
  );
}
