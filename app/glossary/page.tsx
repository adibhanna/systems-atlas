import { BookOpenText } from "lucide-react";
import { GlossaryList } from "@/components/reading-collections";
import { getLesson, termId, vocabulary } from "@/lib/catalog";

export const metadata = {
  title: "Glossary",
  description:
    "Plain-language definitions of engineering terms, each linked to a lesson that puts it to work.",
};
const entries = Object.entries(vocabulary)
  .map(([name, term]) => ({
    name,
    id: termId(name),
    ...term,
    title: getLesson(term.lesson)!.title,
  }))
  .sort((a, b) => a.name.localeCompare(b.name, "en"));
export default async function Glossary({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const initialQuery = typeof q === "string" ? q : "";
  return (
    <div className="shell subpage">
      <header className="page-intro">
        <div className="eyebrow">
          <BookOpenText size={14} /> Reference
        </div>
        <h1>
          Engineering <em>glossary.</em>
        </h1>
        <p>
          Look up a term, then follow it into a lesson to see how it changes a
          system’s behavior.
        </p>
      </header>
      <GlossaryList
        key={initialQuery}
        entries={entries}
        initialQuery={initialQuery}
      />
    </div>
  );
}
