import { Library } from "@/components/library";
import { topicCards } from "@/lib/catalog";
import { tracks, type Track } from "@/lib/types";

export const metadata = {
  title: "Lesson index",
  description: "Browse all the illustrated lessons by collection.",
};
export default async function Topics({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const { track } = await searchParams;
  const initialTrack =
    track && Object.hasOwn(tracks, track) ? (track as Track) : "all";
  return (
    <Library
      key={initialTrack}
      cards={topicCards}
      initialTrack={initialTrack}
      dedicated
    />
  );
}
