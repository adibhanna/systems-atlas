import Hero from "@/components/hero";
import { CollectionShelf } from "@/components/collection-shelf";
import { FurtherReading, Library } from "@/components/library";
import { collectionCounts, topicCards } from "@/lib/catalog";
import { tracks, type Track } from "@/lib/types";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const { track } = await searchParams;
  const initialTrack =
    track && Object.hasOwn(tracks, track) ? (track as Track) : "all";
  return (
    <>
      <Hero />
      <CollectionShelf />
      <Library
        key={initialTrack}
        cards={topicCards}
        initialTrack={initialTrack}
      />
      <FurtherReading
        blogs={collectionCounts.blogs}
        posts={collectionCounts.archive}
      />
    </>
  );
}
