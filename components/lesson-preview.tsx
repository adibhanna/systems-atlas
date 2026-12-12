import type { TopicCard } from "@/lib/types";
import { scenes } from "./scenes";
import { PrincipleSketch } from "./scenes/principles";

export default function LessonPreview({ lesson }: { lesson: TopicCard }) {
  if (lesson.format === "Fundamental") {
    return <PrincipleSketch slug={lesson.slug} />;
  }
  const slug = lesson.slug.replace(/\/example$/, "");
  const Drawing = scenes[slug as keyof typeof scenes];
  return (
    <svg viewBox="0 0 400 180" aria-hidden="true">
      <Drawing step={1} />
    </svg>
  );
}
