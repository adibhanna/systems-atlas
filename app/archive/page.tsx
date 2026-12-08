import Link from "next/link";
import { ChevronRight, ExternalLink, LibraryBig } from "lucide-react";
import { EssayArchive } from "@/components/reading-collections";
import posts from "@/data/archive.json";
export const metadata = { title: "Sam Rose’s essay archive" };
export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <div className="shell subpage">
      <div className="page-intro">
        <div className="eyebrow">
          <LibraryBig size={14} /> Annotated archive
        </div>
        <h1>
          Sam Rose’s <em>field notes.</em>
        </h1>
        <p>
          Explore {posts.length} additional essays spanning systems programming,
          API design, community, and personal writing. The visual essays have
          their own lessons in the topic library.
        </p>
        <div className="source-links">
          <Link href="/collections/fundamentals">
            Visual essay lessons <ChevronRight size={13} />
          </Link>
          <a href="https://samwho.dev/blog" target="_blank" rel="noreferrer">
            Original archive <ExternalLink size={12} />
          </a>
        </div>
      </div>
      <EssayArchive
        key={typeof q === "string" ? q : ""}
        entries={posts}
        initialQuery={typeof q === "string" ? q : ""}
      />
    </div>
  );
}
