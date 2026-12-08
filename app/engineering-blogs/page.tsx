import { BookOpen, ExternalLink, Rss } from "lucide-react";
import { BlogDirectory } from "@/components/reading-collections";
import blogs from "@/data/blogs.json";
import { sources } from "@/lib/catalog";
export const metadata = {
  title: "Engineering blog directory",
  description:
    "A searchable directory of company engineering blogs, individual writers, groups, and technology publications.",
};
export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <div className="shell subpage">
      <div className="page-intro">
        <div className="eyebrow">
          <BookOpen size={14} /> Reading directory
        </div>
        <h1>
          Engineering <em>blogs.</em>
        </h1>
        <p>
          Browse {blogs.length} publications from the Engineering Blogs
          collection, including company teams, independent writers, and
          technology communities.
        </p>
      </div>
      <BlogDirectory
        key={typeof q === "string" ? q : ""}
        entries={blogs}
        initialQuery={typeof q === "string" ? q : ""}
      />
      <div className="credits-note">
        <Rss size={16} />
        <div>
          <p>
            Directory names and addresses come from Kilim Choi and contributors.
            The atlas groups and indexes the original listings. Historical
            domains may redirect or be unavailable.
          </p>
          <div className="source-links">
            <a href={sources.blogs.url} target="_blank" rel="noreferrer">
              Upstream directory <ExternalLink size={12} />
            </a>
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noreferrer"
            >
              Directory license · CC BY-SA 4.0 <ExternalLink size={12} />
            </a>
            <a
              href="https://raw.githubusercontent.com/kilimchoi/engineering-blogs/master/engineering_blogs.opml"
              target="_blank"
              rel="noreferrer"
            >
              RSS feed collection <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
