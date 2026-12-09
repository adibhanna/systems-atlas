import systemDesign from "@/data/system-design.json";
import foundationData from "@/data/design-fundamentals.json";
import type { Lesson } from "./types";

export const designCollection = "/collections/system-design";
export const primer = {
  title: "Anatomy of a system",
  href: designCollection + "/fundamentals",
  summary: "Follow a request from a client to a service and its stored state.",
};

export type ConceptModel = {
  kind: "compare" | "path" | "formula";
  title: string;
  items: { term: string; detail: string }[];
};
export type Foundation = {
  definition: string;
  heading: string;
  mechanism: string;
  decision: string;
  model: ConceptModel;
  detail?: {
    heading: string;
    body: string;
    sourceTitle: string;
    source: string;
  };
  question: string;
  answer: string;
};

const bySlug = new Map(
  Object.entries(foundationData) as [string, Foundation][],
);
export const getFoundation = (slug: string) => bySlug.get(slug);
const designLessons = (systemDesign as Lesson[])
  .slice()
  .sort((a, b) => a.order - b.order);
export const fundamentalLessons = designLessons.filter((lesson) =>
  getFoundation(lesson.slug),
);
export const caseStudies = designLessons.filter((lesson) => lesson.designBrief);
export const exampleHref = (slug: string) => "/learn/" + slug + "/example";

type ReadingKind = "Fundamental" | "Worked example" | "Case study";
const firstReadingLabel: Record<ReadingKind, string> = {
  Fundamental: "First fundamental",
  "Worked example": "Begin the worked examples",
  "Case study": "Begin the case studies",
};
function readings(kind: ReadingKind, lessons: Lesson[]) {
  return lessons.map((lesson, i) => ({
    kind,
    position: i + 1,
    count: lessons.length,
    nextLabel: i === 0 ? firstReadingLabel[kind] : "Next " + kind.toLowerCase(),
    title: kind === "Worked example" ? lesson.scenario : lesson.title,
    href:
      kind === "Worked example"
        ? exampleHref(lesson.slug)
        : "/learn/" + lesson.slug,
  }));
}

export const designReadings = [
  ...readings("Fundamental", fundamentalLessons),
  ...readings("Worked example", fundamentalLessons),
  ...readings("Case study", caseStudies),
];
export function designPosition(slug: string, example: boolean) {
  const href = example ? exampleHref(slug) : "/learn/" + slug;
  const index = designReadings.findIndex((reading) => reading.href === href);
  if (index < 0) return;
  return { current: designReadings[index], next: designReadings[index + 1] };
}
