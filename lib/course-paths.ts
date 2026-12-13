import projects from "@/data/course-projects.json";
import steps from "@/data/course-steps.json";
import { collectionParts, collections } from "./collections";
import { designReadings } from "./design-curriculum";
import { topicCards } from "./catalog";
import type { Track } from "./types";

export function projectStep(slug: string) {
  const task = steps[slug as keyof typeof steps];
  if (!task) throw Error("Missing course task for " + slug);
  return task;
}
export function coursePath(track: Track) {
  const parts = collectionParts(track, topicCards);
  const flat = parts.flatMap((part, i) =>
    part.lessons.map((lesson, index) => ({
      slug: lesson.slug,
      title: lesson.title,
      href: "/learn/" + lesson.slug,
      part: i,
      last: index === part.lessons.length - 1,
      nextLabel: "Next lesson",
    })),
  );
  if (track !== "system-design") return flat;
  const base = new Map(flat.map((item) => [item.slug, item]));
  return designReadings.map((reading) => {
    const slug = reading.href.slice("/learn/".length);
    const item = base.get(slug.replace(/\/example$/, ""))!;
    return {
      ...item,
      slug,
      title: reading.title,
      href: reading.href,
      nextLabel: reading.nextLabel,
      last: item.last && reading.kind !== "Worked example",
    };
  });
}
export function courseLocation(track: Track, slug: string) {
  const path = coursePath(track);
  const index = path.findIndex((l) => l.slug === slug);
  if (index < 0) throw new Error("Missing course path for " + slug);
  const current = path[index],
    part = collections[track].parts[current.part];
  return {
    current,
    part,
    position: index + 1,
    total: path.length,
    previous: path[index - 1],
    next: path[index + 1],
    checkpoint: current.last ? projects[track].checks[current.part] : undefined,
  };
}
