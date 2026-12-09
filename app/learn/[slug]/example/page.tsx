import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonReader } from "@/components/lesson-reader";
import { fundamentalLessons, getFoundation } from "@/lib/design-curriculum";
import { getLesson } from "@/lib/catalog";

export const dynamicParams = false;
export function generateStaticParams() {
  return fundamentalLessons.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
function getExample(slug: string) {
  const lesson = getFoundation(slug) && getLesson(slug);
  if (!lesson) notFound();
  return lesson;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lesson = getExample((await params).slug);
  return { title: lesson.scenario, description: lesson.idea };
}
export default async function WorkedExamplePage({ params }: Props) {
  return <LessonReader lesson={getExample((await params).slug)} example />;
}
