import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { collectionIds, collectionPlate, collections } from "@/lib/collections";
import { collectionCounts } from "@/lib/catalog";

export function CollectionShelf() {
  return (
    <section
      className="collection-shelf shell"
      id="collections"
      aria-labelledby="collections-title"
    >
      <div className="section-head">
        <h2 id="collections-title">Explore the courses</h2>
        <span className="collection-total">
          <BookOpen size={15} />{" "}
          {collectionIds.reduce((n, id) => n + collectionCounts[id], 0)} lessons
        </span>
      </div>
      <div className="collection-grid">
        {collectionIds.map((id, index) => {
          const collection = collections[id];
          return (
            <Link
              href={"/collections/" + id}
              className={"collection-card " + id}
              key={id}
            >
              <div className="collection-plate">
                <Image
                  src={collectionPlate(id)}
                  alt=""
                  fill
                  sizes="(max-width: 590px) 32vw, (max-width: 1450px) 45vw, 29vw"
                />
              </div>
              <div className="collection-copy">
                <div className="collection-meta">
                  <i aria-hidden="true" />
                  Course {String(index + 1).padStart(2, "0")} ·{" "}
                  {collectionCounts[id]} lessons
                </div>
                <h3>{collection.title}</h3>
                <p>{collection.description}</p>
                <span className="collection-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
